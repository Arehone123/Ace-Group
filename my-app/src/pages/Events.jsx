import PageHeader from "../components/PageHeader";
import Seo from "../components/Seo";
import { links } from "../data/site";

export default function Events() {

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
        lead="Explore our AI and Technology bootcamps. Browse curriculum, schedules, and register directly on our dedicated bootcamp platform."
      >
        <a href="https://bootcamps.acetheacademia.org" target="_blank" rel="noreferrer" className="btn btn-primary">View All Bootcamps</a>
        <a href="https://bootcamps.acetheacademia.org/verify" target="_blank" rel="noreferrer" className="btn btn-secondary">Verify Certificate</a>
      </PageHeader>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Our bootcamp platform</p>
          <h2>Everything you need in one place</h2>
        </div>
        <div style={{ maxWidth: "900px", margin: "2rem auto" }}>
          <p style={{ fontSize: "1.1em", lineHeight: "1.8", marginBottom: "1.5rem", textAlign: "center" }}>
            Our dedicated bootcamp platform provides everything you need: detailed curricula, live schedules, instructor profiles, and seamless registration. All information is managed in one integrated system for complete transparency.
          </p>
          <div className="center-actions" style={{ marginTop: "2rem" }}>
            <a href="https://bootcamps.acetheacademia.org" target="_blank" rel="noreferrer" className="btn btn-primary">
              Browse Bootcamps
            </a>
            <a href="https://bootcamps.acetheacademia.org/verify" target="_blank" rel="noreferrer" className="btn btn-secondary">
              Verify Certificate
            </a>
          </div>
        </div>
      </section>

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
