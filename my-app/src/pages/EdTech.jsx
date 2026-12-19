import RouteLink from "../components/RouteLink";
import PageIntro from "../components/PageIntro";
import Seo from "../components/Seo";
import Status from "../components/Status";
import WhatsAppForm from "../components/WhatsAppForm";
import { links, whatsappLink, whatsappMessages } from "../data/site";

const principles = [
  {
    title: "Built from real classes",
    text: "Ideas start with what we see while tutoring and teaching: where learners get stuck and what helps them move forward.",
  },
  {
    title: "Practice and feedback",
    text: "We focus on tools that make it easier to practise, get useful feedback and see progress over time.",
  },
  {
    title: "Phones first",
    text: "Most of our learners use their phones, so we design for small screens and limited data.",
  },
  {
    title: "Tested before launch",
    text: "We only list a tool here once people can use it. Before that, we invite early testers to try it.",
  },
];

export default function EdTech() {
  return (
    <>
      <Seo
        title="Educational Technology | Ace the Academia"
        description="Ace the Academia is developing digital learning tools for practice, feedback and progress. Schools, educators and testers can register interest in early access."
        path="/edtech"
      />

      <PageIntro
        eyebrow="Educational technology"
        title={<>Learning tools, <em className="accent">built from what we see in class.</em></>}
        lead="Technology is part of how we teach. Alongside tutoring and bootcamps, we are developing digital tools that help learners practise, get feedback and see their progress."
      >
        <Status kind="dev">○ In development</Status>
      </PageIntro>

      <section className="section section--cream">
        <div className="container">
          <div className="section-head">
            <h2>How we approach it</h2>
          </div>
          <div className="cols">
            {principles.map((p) => (
              <div className="mini" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid align-start">
          <div className="col-6 stack">
            <h2>What exists today</h2>
            <p className="muted">
              Our bootcamp platform already handles bootcamp listings, registration and certificate verification.
              Our learning tools for tutoring are still being built, and we will show each one here when it is ready.
            </p>
            <div className="btn-row">
              <a href={links.bootcamps} target="_blank" rel="noreferrer" className="btn btn--secondary">Visit the bootcamp platform</a>
              <a href={links.verifyCertificate} target="_blank" rel="noreferrer" className="btn btn--secondary">Verify a certificate</a>
            </div>
          </div>
          <div id="early-access" className="col-5 start-8 callout stack">
            <h2 style={{ fontSize: "1.5rem" }}>Early access</h2>
            <p className="muted">
              Schools, educators and learners who want to try early versions, or tell us what they need, can register
              interest on WhatsApp.
            </p>
            <a href={whatsappLink(whatsappMessages.edtech)} target="_blank" rel="noreferrer" className="btn btn--primary" style={{ alignSelf: "flex-start" }}>
              Register interest on WhatsApp
            </a>
            <p className="small muted">
              Prefer email? <a href={`mailto:${links.email}`}>{links.email}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule-top">
        <div className="container grid align-start">
          <div className="col-7 stack stack--tight">
            <h2>Tell us what would help</h2>
            <p className="muted">A teacher, a parent or a learner with an idea? Send us a note.</p>
          </div>
          <div className="col-5">
            <WhatsAppForm placeholder="What would make learning easier for you or your learners?" fallback={whatsappMessages.edtech} />
          </div>
        </div>
      </section>

      <section className="section--tight section--cream">
        <div className="container">
          <p>
            Looking for business automation or software instead? That is our sister company,{" "}
            <a href={links.acesoftwares} target="_blank" rel="noreferrer">AceSoftwares</a>.{" "}
            <RouteLink to="/about">More about us</RouteLink>.
          </p>
        </div>
      </section>
    </>
  );
}
