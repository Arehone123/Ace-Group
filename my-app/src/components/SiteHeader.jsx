import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { navigation } from "../data/site";
import RouteLink from "./RouteLink";

function isCurrent(pathname, to) {
  return pathname === to || pathname.startsWith(`${to}/`);
}

export default function SiteHeader({ dark = false }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={`site-header${dark ? " is-dark" : ""}`}>
      <div className="container">
        <RouteLink to="/" className="brand" aria-label="Ace the Academia, home">
          <img src="/brand/ace-emblem-96.png" alt="" width="48" height="48" />
          <span className="brand-name">
            <strong>Ace the Academia</strong>
            <small>Est. 2022 · South Africa</small>
          </span>
        </RouteLink>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
            <path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          Menu
        </button>

        <nav id="primary-nav" className={`primary-nav${open ? " is-open" : ""}`} aria-label="Main">
          <ul>
            {navigation.map((item) => (
              <li key={item.to}>
                <RouteLink to={item.to} aria-current={isCurrent(pathname, item.to) ? "page" : undefined}>
                  {item.label}
                </RouteLink>
              </li>
            ))}
          </ul>
          <RouteLink to="/register" className={`btn ${dark ? "btn--gold" : "btn--primary"}`}>
            Register
          </RouteLink>
        </nav>
      </div>
    </header>
  );
}
