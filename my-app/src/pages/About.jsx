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
        title="About Ace Group | Ace the Academia"
        description="Ace Group of Companies is a South African education group focused on transformative learning programmes and educational technology platforms."
        path="/about"
      />
      <PageHeader
        eyebrow="About Ace Group"
        title="A South African group focused on education and educational technology."
        lead="Ace Group delivers quality learning programmes and digital platforms that transform education for learners, teachers and institutions across Africa."
      >
        <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-primary">View LinkedIn</a>
        <RouteLink to="/divisions" className="btn btn-secondary">See Divisions</RouteLink>
      </PageHeader>

      <section className="split-section align-start">
        <div>
          <p className="eyebrow">Operating idea</p>
          <h2>One group, multiple routes to impact.</h2>
        </div>
        <div className="story-copy">
          <p>{company.legalName} is a proudly South African education group focused on quality learning and technology-enabled outcomes.</p>
          <p>The group is structured around two complementary divisions: Ace the Academia, which delivers learning programmes and institutional training; and Educational Technology, which builds digital platforms for learner engagement and measurement. Together they strengthen each other.</p>
          <p>Our direction is simple: build education services that people can understand, pay for, access and use with confidence.</p>
        </div>
      </section>

      <section className="section-block muted-section">
        <div className="section-heading">
          <p className="eyebrow">How we work</p>
          <h2>Principles that keep the group grounded.</h2>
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
          <span>2024</span>
          <div>
            <h3>Foundation</h3>
            <p>Ace Group is established with an ambition to connect education, technology and mobility.</p>
          </div>
        </div>
        <div className="timeline-item">
          <span>2026</span>
          <div>
            <h3>Practical training</h3>
            <p>Ace the Academia launches focused live programmes such as the AI n8n Automation Bootcamp.</p>
          </div>
        </div>
        <div className="timeline-item">
          <span>Next</span>
          <div>
            <h3>Education expansion</h3>
            <p>Academy and EdTech grow through partnership programmes, platform enhancements and expanded reach across Africa.</p>
          </div>
        </div>
      </section>
    </>
  );
}
