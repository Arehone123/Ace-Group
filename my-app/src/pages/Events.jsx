import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";
import { bootcamp, links } from "../data/site";
import { fetchBootcamps } from "../lib/bootcampApi";

export default function Events() {
  const [bootcamps, setBootcamps] = useState([bootcamp]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadBootcamps() {
      try {
        setLoading(true);
        const data = await fetchBootcamps();
        setBootcamps(Array.isArray(data) ? data : [data]);
        setError(null);
      } catch (err) {
        console.warn("Failed to fetch bootcamps from GitHub, using local data:", err);
        setBootcamps([bootcamp]);
        setError(null); // Don't show error to user, just use fallback
      } finally {
        setLoading(false);
      }
    }
    loadBootcamps();
  }, []);

  const primaryBootcamp = bootcamps[0] || bootcamp;

  return (
    <>
      <Seo
        title="Bootcamps | Ace the Academia"
        description="Upcoming bootcamps from Ace the Academia: AI-powered learning programmes including automation, development and technology skills."
        path="/events"
      />
      <PageHeader
        eyebrow="Ace the Academia bootcamps"
        title="Transform your skills with our intensive programmes"
        lead="Join live, online bootcamps designed to teach practical AI and technology skills. Enrol now and start your learning journey."
      >
        <a href={links.payment} target="_blank" rel="noreferrer" className="btn btn-primary">View Bootcamps</a>
        <a href={links.whatsapp} target="_blank" rel="noreferrer" className="btn btn-secondary">Register on WhatsApp</a>
      </PageHeader>

      {loading && (
        <section className="section-block">
          <p style={{ textAlign: "center", padding: "2rem" }}>Loading bootcamp schedules...</p>
        </section>
      )}

      {!loading && bootcamps.length > 0 && (
        <>
          <section className="event-overview">
            <div className="event-main-panel">
              <p className="eyebrow">Featured programme</p>
              <h2>{primaryBootcamp.title || "Transform your skills"}</h2>
              <p>{primaryBootcamp.summary || primaryBootcamp.description}</p>
              {primaryBootcamp.tags && (
                <div className="tag-list">
                  {primaryBootcamp.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              )}
            </div>
            <aside className="price-panel">
              <span>Bootcamp investment</span>
              <strong>{primaryBootcamp.price || "Contact for pricing"}</strong>
              <p>{primaryBootcamp.paymentInfo || "Once-off payment | Full programme access"}</p>
              <a href={links.payment} target="_blank" rel="noreferrer" className="btn btn-primary">Secure Your Spot</a>
              <small>Payments are processed through the iKhokha secure payment link.</small>
            </aside>
          </section>

          <section className="section-block muted-section">
            <div className="section-heading">
              <p className="eyebrow">Programme facts</p>
              <h2>Everything important at a glance.</h2>
            </div>
            <div className="fact-grid">
              <article><span>Date</span><strong>{primaryBootcamp.dateRange || primaryBootcamp.startDate || "TBD"}</strong></article>
              <article><span>Duration</span><strong>{primaryBootcamp.duration || "Check details"}</strong></article>
              <article><span>Delivery</span><strong>{primaryBootcamp.delivery || "Live online"}</strong></article>
              <article><span>Host</span><strong>{primaryBootcamp.host || "Ace the Academia"}</strong></article>
            </div>
          </section>

          {primaryBootcamp.phases && primaryBootcamp.phases.length > 0 && (
            <section className="section-block">
              <div className="section-heading">
                <p className="eyebrow">Curriculum</p>
                <h2>Learn structured skills week by week.</h2>
              </div>
              <div className="phase-grid">
                {primaryBootcamp.phases.map((phase) => (
                  <article className="phase-card" key={phase.number || phase.title}>
                    <div>
                      <span>{phase.number || "•"}</span>
                      <small>{phase.label || phase.week}</small>
                    </div>
                    <h3>{phase.title}</h3>
                    <ul>
                      {(phase.items || phase.topics || []).map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}

          {(primaryBootcamp.includes || primaryBootcamp.outcomes) && (
            <section className="split-section align-start">
              <div>
                <p className="eyebrow">Included</p>
                <h2>Everything you need to succeed.</h2>
              </div>
              <div className="two-list-grid">
                {primaryBootcamp.includes && (
                  <div>
                    <h3>What you get</h3>
                    <ul>
                      {primaryBootcamp.includes.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                )}
                {primaryBootcamp.outcomes && (
                  <div>
                    <h3>What you can do</h3>
                    <ul>
                      {primaryBootcamp.outcomes.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {bootcamps.length > 1 && (
            <section className="section-block">
              <div className="section-heading">
                <p className="eyebrow">All bootcamps</p>
                <h2>Explore our complete programme offerings.</h2>
              </div>
              <div className="service-grid">
                {bootcamps.map((bc) => (
                  <div className="service-card" key={bc.id || bc.slug || bc.title}>
                    <span className="service-number">{bc.number || "✓"}</span>
                    <h3>{bc.title || bc.name}</h3>
                    <p>{bc.summary || bc.description}</p>
                    <span className="text-link">{bc.price || "Learn more"}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      <section className="cta-band">
        <p className="eyebrow">Ready to enrol</p>
        <h2>Secure your place in our next bootcamp.</h2>
        <div className="center-actions">
          <a href={links.payment} target="_blank" rel="noreferrer" className="btn btn-primary">Pay with iKhokha</a>
          <RouteLink to="/delivery-timeline" className="btn btn-secondary">Delivery Timeline</RouteLink>
        </div>
      </section>
    </>
  );
}
