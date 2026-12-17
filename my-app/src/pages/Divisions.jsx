import PageHeader from "../components/PageHeader";
import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";
import { services } from "../data/site";

export default function Divisions() {
  return (
    <>
      <Seo
        title="What We Offer | Ace the Academia"
        description="Ace the Academia programmes and services: AI-powered learning, professional certifications and institutional training for Africa."
        path="/divisions"
      />
      <PageHeader
        eyebrow="Our programmes"
        title="Quality education powered by Artificial Intelligence and Technology."
        lead="Discover how Ace the Academia combines excellence in teaching with cutting-edge technology to create transformative learning experiences."
      />

      <section className="section-block">
        <div className="division-list">
          {services.map((service) => (
            <RouteLink to={`/divisions/${service.slug}`} className="division-row" key={service.slug}>
              <span>{service.number}</span>
              <div>
                <h2>{service.name}</h2>
                <p>{service.intro}</p>
              </div>
              <strong>{service.shortCode}</strong>
            </RouteLink>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div>
          <p className="eyebrow">Our methodology</p>
          <h2>Learning powered by intelligence.</h2>
        </div>
        <div className="process-grid">
          <article>
            <span>01</span>
            <h3>Personalize</h3>
            <p>AI systems learn from each learner to tailor content, pace and difficulty to individual needs.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Engage</h3>
            <p>Interactive, technology-enhanced experiences that make learning practical and enjoyable.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Measure</h3>
            <p>Real-time analytics help teachers and learners understand progress and adjust strategies.</p>
          </article>
        </div>
      </section>
    </>
  );
}
