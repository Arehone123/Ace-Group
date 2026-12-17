import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";
import BootcampRegistration from "../components/BootcampRegistration";
import { links } from "../data/site";
import { fetchBootcamps } from "../lib/bootcampOrganizerClient";

export default function Events() {
  const [bootcamps, setBootcamps] = useState([]);
  const [selectedBootcamp, setSelectedBootcamp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showRegistration, setShowRegistration] = useState(false);

  useEffect(() => {
    async function loadBootcamps() {
      try {
        setLoading(true);
        const data = await fetchBootcamps();
        setBootcamps(Array.isArray(data) ? data : [data]);
        if (data && data.length > 0) {
          setSelectedBootcamp(Array.isArray(data) ? data[0] : data);
        }
        setError(null);
      } catch (err) {
        console.error("Failed to fetch bootcamps:", err);
        setError("Unable to load bootcamps. Please try again later.");
        setBootcamps([]);
      } finally {
        setLoading(false);
      }
    }
    loadBootcamps();
  }, []);

  const handleRegistrationSuccess = (result) => {
    // Show success message for 3 seconds then hide the form
    setTimeout(() => {
      setShowRegistration(false);
    }, 3000);
  };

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
        lead="Join live, online bootcamps designed to teach practical AI and technology skills. Register below and start your learning journey."
      ></PageHeader>

      {error && (
        <section className="section-block">
          <div style={{ textAlign: "center", padding: "2rem", color: "#c33" }}>
            <p>{error}</p>
            <p style={{ fontSize: "0.9em", marginTop: "1rem" }}>
              Please try again later or contact us at {links.email}
            </p>
          </div>
        </section>
      )}

      {loading && (
        <section className="section-block">
          <p style={{ textAlign: "center", padding: "2rem" }}>Loading bootcamp schedules...</p>
        </section>
      )}

      {!loading && bootcamps.length > 0 && selectedBootcamp && (
        <>
          <section className="event-overview">
            <div className="event-main-panel">
              <p className="eyebrow">Featured programme</p>
              <h2>{selectedBootcamp.title || selectedBootcamp.name}</h2>
              <p>{selectedBootcamp.summary || selectedBootcamp.description}</p>
              {selectedBootcamp.tags && (
                <div className="tag-list">
                  {selectedBootcamp.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              )}
            </div>
            <aside className="price-panel">
              <span>Learn directly with us</span>
              <strong>Register below</strong>
              <p>Fill out the form to express your interest in this bootcamp.</p>
              <button
                onClick={() => setShowRegistration(!showRegistration)}
                className="btn btn-primary"
              >
                {showRegistration ? "Hide Registration" : "Register Now"}
              </button>
            </aside>
          </section>

          {showRegistration && selectedBootcamp && (
            <section className="section-block">
              <div className="section-heading">
                <p className="eyebrow">Join {selectedBootcamp.title}</p>
                <h2>Register your interest</h2>
              </div>
              <div style={{ maxWidth: "600px", margin: "2rem auto" }}>
                <BootcampRegistration
                  bootcamp={selectedBootcamp}
                  onSuccess={handleRegistrationSuccess}
                />
              </div>
            </section>
          )}

          <section className="section-block muted-section">
            <div className="section-heading">
              <p className="eyebrow">Programme facts</p>
              <h2>Everything important at a glance.</h2>
            </div>
            <div className="fact-grid">
              <article><span>Topic</span><strong>{selectedBootcamp.topic || "AI & Technology"}</strong></article>
              <article><span>Level</span><strong>{selectedBootcamp.level || "Practical"}</strong></article>
              <article><span>Delivery</span><strong>{selectedBootcamp.mode || "Live online"}</strong></article>
              <article><span>Apply by</span><strong>{selectedBootcamp.applyBy || "Contact us"}</strong></article>
            </div>
          </section>

          {bootcamps.length > 1 && (
            <section className="section-block">
              <div className="section-heading">
                <p className="eyebrow">All bootcamps</p>
                <h2>Explore our complete programme offerings.</h2>
              </div>
              <div className="service-grid">
                {bootcamps.map((bc) => (
                  <div
                    className="service-card"
                    key={bc.id || bc.slug || bc.title}
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedBootcamp(bc);
                      setShowRegistration(false);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    <span className="service-number">✓</span>
                    <h3>{bc.title || bc.name}</h3>
                    <p>{bc.summary || bc.description}</p>
                    <span className="text-link">Select this bootcamp</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {!loading && bootcamps.length === 0 && !error && (
        <section className="section-block">
          <p style={{ textAlign: "center", padding: "2rem" }}>
            No bootcamps available at the moment. Check back soon!
          </p>
        </section>
      )}

      <section className="cta-band">
        <p className="eyebrow">Questions?</p>
        <h2>Get in touch with us.</h2>
        <div className="center-actions">
          <a href={`mailto:${links.email}`} className="btn btn-primary">Email us</a>
          <a href={links.whatsapp} target="_blank" rel="noreferrer" className="btn btn-secondary">WhatsApp</a>
        </div>
      </section>
    </>
  );
}
