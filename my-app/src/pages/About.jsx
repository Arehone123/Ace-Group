import PageHeader from "../components/PageHeader";
import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";
import { company, links } from "../data/site";

const values = [
  { title: "Usefulness", text: "We prioritise products, programmes and services that solve specific problems for specific people." },
  { title: "Trust", text: "Clear communication, transparent payment flows and reliable delivery are part of the product." },
  { title: "Momentum", text: "We work in practical increments so ideas move from concept to launch without losing quality." },
  { title: "Access", text: "Our education and technology work is designed for people navigating real constraints." },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Ace the Academia"
        description="Ace the Academia: advancing education in South Africa through Artificial Intelligence, Technology and innovative learning programmes."
        path="/about"
      />
      <PageHeader
        eyebrow="About Us"
        title="Advancing Education with Artificial Intelligence and Technology."
        lead="Ace the Academia is committed to transforming how people learn by harnessing the power of AI and Technology to create accessible, engaging and measurable educational experiences across Africa."
      >
        <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-primary">View LinkedIn</a>
        <RouteLink to="/events" className="btn btn-secondary">See Bootcamps</RouteLink>
      </PageHeader>

      <section className="split-section align-start">
        <div>
          <p className="eyebrow">Operating idea</p>
          <h2>One group, multiple routes to impact.</h2>
        </div>
        <div className="story-copy">
          <p>{company.legalName} is a proudly South African education organization dedicated to advancing learning through Artificial Intelligence and Technology.</p>
          <p>We believe that the future of education lies at the intersection of great teaching and intelligent technology. By combining pedagogical excellence with AI-powered systems, we create learning experiences that are personalized, engaging, and measurable.</p>
          <p>Our mission is simple: empower learners and educators with AI and Technology to achieve extraordinary outcomes. Everything we build is designed to be accessible, affordable and impactful for South African learners and institutions.</p>
        </div>
      </section>

      <section className="section-block muted-section">
        <div className="section-heading">
          <p className="eyebrow">Our values</p>
          <h2>Principles that guide our work.</h2>
        </div>
        <div className="value-grid">
          {values.map((value) => (
            <article className="value-card" key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="timeline-section">
        <div className="timeline-item">
          <span>2022</span>
          <div>
            <h3>Foundation</h3>
            <p>Ace the Academia is established in South Africa by founder Arehone Matodzi and co-founder Mayimunah Nagayi, with a vision to advance education through Artificial Intelligence and Technology.</p>
          </div>
        </div>
        <div className="timeline-item">
          <span>2026</span>
          <div>
            <h3>AI-Powered programmes</h3>
            <p>Launch of innovative programmes including the AI n8n Automation Bootcamp, bringing cutting-edge skills to learners.</p>
          </div>
        </div>
        <div className="timeline-item">
          <span>Next</span>
          <div>
            <h3>Africa-wide impact</h3>
            <p>Scaling AI-powered learning programmes and platforms to serve more learners and institutions across Africa.</p>
          </div>
        </div>
      </section>
    </>
  );
}
