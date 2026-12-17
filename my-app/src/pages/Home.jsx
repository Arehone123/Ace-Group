import heroImage from "../assets/hero.png";
import { bootcamp, company, links, services } from "../data/site";
import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";

const proofPoints = [
  { value: "AI-Powered", label: "Learning Programmes" },
  { value: "2024", label: "Established in South Africa" },
  { value: "6", label: "Bootcamp weeks" },
  { value: "R720", label: "Current programme price" },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Ace the Academia — Education Powered by AI and Technology"
        description="Ace the Academia: transformative education programmes and AI-powered learning solutions in South Africa."
        path="/"
      />
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">{company.location} | {company.established}</p>
          <h1>Advancing education with Artificial Intelligence and Technology.</h1>
          <p className="hero-lead">
            {company.name} delivers transformative learning programmes powered by AI and Technology, helping learners, teachers and institutions achieve better outcomes with less friction.
          </p>
          <div className="hero-actions">
            <RouteLink to="/divisions" className="btn btn-primary">Explore Divisions</RouteLink>
            <RouteLink to="/events" className="btn btn-secondary">View Bootcamp</RouteLink>
          </div>
        </div>
        <div className="hero-media" aria-label="Ace Group visual identity">
          <img src={heroImage} alt="Ace Group technology and learning visual" />
          <div className="hero-media-caption">
            <span>ACE</span>
            <strong>Group of Companies</strong>
          </div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Ace Group highlights">
        {proofPoints.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="feature-banner">
        <div>
          <p className="eyebrow">Now enrolling</p>
          <h2>{bootcamp.title}</h2>
          <p>{bootcamp.dateRange} | {bootcamp.duration} | {bootcamp.delivery}</p>
        </div>
        <div className="banner-actions">
          <a href={links.payment} target="_blank" rel="noreferrer" className="btn btn-primary">Pay with iKhokha</a>
          <RouteLink to="/events" className="btn btn-secondary">Programme Details</RouteLink>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Our approach</p>
          <h2>AI and Technology at the heart of education.</h2>
          <p>We combine proven pedagogical methods with cutting-edge Artificial Intelligence and Technology to create learning experiences that are engaging, measurable and impactful.</p>
        </div>
        <div className="principles-list">
          <article>
            <h3>Intelligent Learning</h3>
            <p>AI-powered systems that adapt to individual learner needs and optimize outcomes.</p>
          </article>
          <article>
            <h3>Technology-Enhanced</h3>
            <p>Digital platforms that make quality education accessible to everyone, everywhere.</p>
          </article>
          <article>
            <h3>Outcome-Focused</h3>
            <p>Programmes designed with clear results in mind, measured and refined continuously.</p>
          </article>
        </div>
      </section>

      <section className="split-section">
        <div>
          <p className="eyebrow">Why Ace the Academia</p>
          <h2>Education. Technology. Intelligence. Impact.</h2>
        </div>
        <div className="principles-list">
          <article>
            <h3>Built for Africa</h3>
            <p>Designed with South African learners and institutions in mind, understanding local needs and leveraging global best practices.</p>
          </article>
          <article>
            <h3>AI-Driven Excellence</h3>
            <p>We use Artificial Intelligence to personalize learning, predict outcomes and continuously improve our programmes.</p>
          </article>
          <article>
            <h3>Real-World Results</h3>
            <p>From bootcamp enrolment to learner success, we focus on measurable outcomes that matter.</p>
          </article>
        </div>
      </section>

      <section className="cta-band">
        <p className="eyebrow">Connect with us</p>
        <h2>Follow Ace the Academia and stay close to the work.</h2>
        <div className="center-actions">
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-primary">Open LinkedIn</a>
          <RouteLink to="/contact" className="btn btn-secondary">Contact Ace Group</RouteLink>
        </div>
      </section>
    </>
  );
}
