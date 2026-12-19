import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";
import UpcomingBootcamps from "../components/UpcomingBootcamps";
import { SITE_URL, links, whatsappLink, whatsappMessages } from "../data/site";
import { events } from "../data/events";

const dateFormat = new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "long", year: "numeric" });
const formatDate = (iso) => dateFormat.format(new Date(`${iso}T00:00:00`));

const steps = [
  "Browse current bootcamps on our bootcamp platform: curriculum, schedule, price and level.",
  "Register for a bootcamp directly on the platform.",
  "Join the live, practical sessions and build working projects.",
  "Receive a certificate that anyone can verify on the platform.",
];

function EventList({ items }) {
  return (
    <ul className="rule-list">
      {items.map((e) => (
        <li key={e.slug}>
          <p className="eyebrow">{formatDate(e.date)} · {e.place}</p>
          <h3 style={{ fontFamily: "var(--sans)", fontWeight: 600, fontSize: "1.15rem", margin: "4px 0" }}>{e.title}</h3>
          <p className="muted">{e.summary}</p>
          {e.link && <a className="text-link" href={e.link} target="_blank" rel="noreferrer">More details</a>}
        </li>
      ))}
    </ul>
  );
}

export default function Events() {
  // Events are filtered by date at build time; the data file is the source.
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.upcoming.filter((e) => e.date >= today);
  const past = [...events.past].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <Seo
        title="Bootcamps & Events | Ace the Academia"
        description="Live, practical bootcamps in AI, automation and programming from Ace the Academia. Browse current bootcamps, register and verify certificates on our bootcamp platform."
        path="/events"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Bootcamps & Events",
          url: `${SITE_URL}/events`,
          about: "Practical technology bootcamps and educational events by Ace the Academia",
          relatedLink: [links.bootcamps, links.verifyCertificate],
        }}
      />

      <section className="page-intro is-dark">
        <div className="container grid align-end">
          <div className="col-7 stack">
            <p className="eyebrow">Bootcamps · Short courses · Workshops</p>
            <h1 className="poster-title">
              Learn it <br />by <span className="gold">building</span> it.
            </h1>
            <p className="lead">
              Live, practical bootcamps in AI, automation and programming. Curriculum, schedules, prices and
              registration are all on our dedicated bootcamp platform.
            </p>
            <div className="btn-row">
              <a href={links.bootcamps} target="_blank" rel="noreferrer" className="btn btn--gold">Browse bootcamps</a>
              <a href={links.verifyCertificate} target="_blank" rel="noreferrer" className="btn btn--light">Verify a certificate</a>
            </div>
          </div>
          <div className="col-4 start-9 stack stack--tight" style={{ borderLeft: "1px solid var(--black-rule)", paddingLeft: 20 }}>
            <p className="eyebrow">Where to go</p>
            <p><strong>Register for a bootcamp:</strong> on the bootcamp platform.</p>
            <p><strong>Check a certificate:</strong> on the platform's verify page.</p>
            <p><strong>Questions:</strong> <a href={whatsappLink(whatsappMessages.bootcampQuestion)} target="_blank" rel="noreferrer">WhatsApp us</a> or <a href={`mailto:${links.email}`}>email</a>.</p>
          </div>
        </div>
      </section>

      <section className="section is-dark">
        <div className="container grid align-start">
          <div className="col-7">
            <UpcomingBootcamps limit={6} />
          </div>
          <div className="col-4 start-9 stack">
            <h2>How it works</h2>
            <ol className="steps">
              {steps.map((s) => <li key={s}><span>{s}</span></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="section is-dark" style={{ borderTop: "1px solid var(--black-rule)" }}>
        <div className="container grid align-center">
          <div className="col-7 stack">
            <p className="eyebrow">For teams</p>
            <h2>Run a bootcamp for your organisation</h2>
            <p className="lead">
              We can adapt our practical training for your staff or learners. If you want automation or software built
              for your business instead, that is our sister company,{" "}
              <a href={links.acesoftwares} target="_blank" rel="noreferrer">AceSoftwares</a>.
            </p>
          </div>
          <div className="col-4 start-9">
            <RouteLink to="/for-organisations" className="btn btn--light">Training for organisations</RouteLink>
          </div>
        </div>
      </section>

      <section id="events" className="section">
        <div className="container">
          <div className="section-head">
            <h2>Workshops &amp; events</h2>
            <p>Educational events and hands-on workshops, separate from our bootcamps.</p>
          </div>
          <div className="grid align-start">
            <div className="col-6 stack">
              <p className="eyebrow">Upcoming</p>
              {upcoming.length > 0 ? (
                <EventList items={upcoming} />
              ) : (
                <p className="muted">
                  No events are scheduled right now. Follow us on{" "}
                  <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> to hear about the next one.
                </p>
              )}
            </div>
            <div className="col-6 stack">
              <p className="eyebrow">Past highlights</p>
              {past.length > 0 ? (
                <EventList items={past} />
              ) : (
                <p className="muted">Past workshops and events will be listed here once their details are confirmed.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
