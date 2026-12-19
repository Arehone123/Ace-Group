import { useEffect, useState } from "react";
import { fetchBootcamps } from "../lib/bootcampOrganizerClient";
import { links } from "../data/site";

const dateFormat = new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "short", year: "numeric" });

function formatDate(iso) {
  const date = new Date(`${iso}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : dateFormat.format(date);
}

function formatPrice(cents, currency) {
  if (typeof cents !== "number" || cents <= 0) return null;
  const amount = (cents / 100).toLocaleString("en-ZA", { maximumFractionDigits: 0 });
  return currency === "ZAR" || !currency ? `R${amount}` : `${currency} ${amount}`;
}

const capitalise = (value) => (typeof value === "string" && value ? value[0].toUpperCase() + value.slice(1) : null);

/** Keep only published bootcamps that have not started yet, soonest first. */
function upcoming(items) {
  const today = new Date().toISOString().slice(0, 10);
  return items
    .filter((b) => b && typeof b.title === "string" && (!b.status || b.status === "published"))
    .filter((b) => typeof b.start_date === "string" && b.start_date >= today)
    .sort((a, b) => a.start_date.localeCompare(b.start_date));
}

/**
 * Lists upcoming bootcamps from the bootcamp platform's public API, after the
 * page has loaded. The prerendered page (and any failure) shows a plain link
 * to the platform instead, so the page never depends on the API being up.
 * Registration always happens on the platform.
 */
// Prices are left to the platform until we confirm how it stores them
// (price_cents is assumed to be cents). Pass showPrice to display them.
export default function UpcomingBootcamps({ limit = 4, showPrice = false }) {
  const [items, setItems] = useState(null);

  useEffect(() => {
    let active = true;
    fetchBootcamps()
      .then((list) => active && setItems(upcoming(list).slice(0, limit)))
      .catch(() => active && setItems([]));
    return () => {
      active = false;
    };
  }, [limit]);

  if (!items || items.length === 0) {
    return (
      <p className="lead">
        Current bootcamps, with dates, prices and registration, are listed on our{" "}
        <a href={links.bootcamps} target="_blank" rel="noreferrer">bootcamp platform</a>.
      </p>
    );
  }

  return (
    <div className="stack">
      <p className="eyebrow">Upcoming on our bootcamp platform</p>
      <ul className="bootcamp-list">
        {items.map((b) => {
          const start = formatDate(b.start_date);
          const end = b.end_date ? formatDate(b.end_date) : null;
          const facts = [capitalise(b.mode), capitalise(b.level), showPrice && formatPrice(b.price_cents, b.currency)].filter(Boolean);
          return (
            <li className="bootcamp-item" key={b.id || b.slug || b.title}>
              <div>
                {start && <p className="when">{start}{end ? ` – ${end}` : ""}</p>}
                <h3>{b.title}</h3>
                <p className="meta">
                  {[b.topic, ...facts].filter(Boolean).join(" · ")}
                  {b.is_full && <strong> · Full</strong>}
                </p>
              </div>
              <a
                className="btn btn--light"
                href={links.bootcamps}
                target="_blank"
                rel="noreferrer"
                aria-label={`${b.title}: details and registration on the bootcamp platform`}
              >
                Details &amp; registration
              </a>
            </li>
          );
        })}
      </ul>
      <p className="small" style={{ color: "var(--on-dark-muted)" }}>
        Live from bootcamps.acetheacademia.org. See the platform for prices, full details and registration.
      </p>
    </div>
  );
}
