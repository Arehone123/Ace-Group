import PageIntro from "../components/PageIntro";
import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";
import { company, links } from "../data/site";
import { tutors } from "../data/tutoring";

const values = [
  { title: "Understanding first", text: "We teach so that learners understand the work, not just the answer to one question." },
  { title: "Usefulness", text: "We build programmes and tools that solve specific problems for specific people." },
  { title: "Trust", text: "Clear communication, honest information and reliable delivery are part of what we offer." },
  { title: "Access", text: "Our work is designed for people navigating real constraints: time, money, data and distance." },
];

const timeline = [
  {
    year: "2022",
    title: "Foundation",
    text: "Ace the Academia is established in South Africa by founder Arehone Matodzi and co-founder Mayimunah Nagayi, starting with online tutoring for high school and university students.",
  },
  {
    year: "2026",
    title: "Bootcamp platform",
    text: "We open our bootcamp platform for practical programmes in AI, automation and programming, with online registration and certificate verification.",
  },
  {
    year: "Next",
    title: "Educational technology",
    text: "We are developing digital learning tools that grow out of our own classes.",
  },
];

// Founder first, then co-founder.
const founders = [...tutors].sort(
  (a, b) => Number(b.role.startsWith("Founder")) - Number(a.role.startsWith("Founder")),
);

export default function About() {
  return (
    <>
      <Seo
        title="About Ace the Academia"
        description="Ace the Academia is a South African education and educational technology company, founded in 2022 by Arehone Matodzi and Mayimunah Nagayi."
        path="/about"
      />

      <PageIntro
        eyebrow={`About us · Est. ${company.established}`}
        title={<>Advancing education with <em className="accent">AI and technology.</em></>}
        lead={`${company.name} is a South African education and educational technology company. We tutor high school and university students, run practical technology bootcamps, and are developing digital learning tools.`}
      />

      <section className="section section--cream">
        <div className="container grid align-start">
          <div className="col-4 stack">
            <h2>Why we exist</h2>
          </div>
          <div className="col-7 start-6 stack">
            <p>
              We believe the future of education lies where good teaching meets useful technology. We started by tutoring
              students through the subjects and modules that hold them back, and we have grown into practical technology
              training and our own learning tools.
            </p>
            <p>
              Our aim is simple: help learners, students and working people build real understanding and real skills,
              in ways that are accessible and affordable for South Africans.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Founders</h2>
          </div>
          <div className="tutors">
            {founders.map((t) => (
              <article className="tutor" key={t.name}>
                <img className="tutor-photo" src={t.photo} alt={`${t.name}, ${t.role}`} width="150" height="150" loading="lazy" />
                <div>
                  <h3>{t.name}</h3>
                  <p className="role">{t.role}</p>
                  <p className="muted">{t.qualification}</p>
                </div>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            <RouteLink to="/tutoring#tutors" className="text-link">Full tutor profiles</RouteLink>
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="section-head">
            <h2>What guides our work</h2>
          </div>
          <div className="cols">
            {values.map((v) => (
              <div className="mini" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid align-start">
          <div className="col-4">
            <h2>Our story so far</h2>
          </div>
          <ol className="col-7 start-6 timeline">
            {timeline.map((item) => (
              <li key={item.year}>
                <span className="timeline-year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section--tight section--cream section--rule-top">
        <div className="container grid align-center">
          <div className="col-8">
            <p>
              <strong>Our sister company.</strong> Business automation and software development are handled by{" "}
              <a href={links.acesoftwares} target="_blank" rel="noreferrer">AceSoftwares</a>. Ace the Academia focuses on
              education and educational technology.
            </p>
          </div>
          <div className="col-4" style={{ textAlign: "right" }}>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn--secondary">Follow us on LinkedIn</a>
          </div>
        </div>
      </section>
    </>
  );
}
