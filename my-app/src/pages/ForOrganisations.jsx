import PageIntro from "../components/PageIntro";
import Seo from "../components/Seo";
import Status from "../components/Status";
import { links, whatsappLink, whatsappMessages } from "../data/site";

const offers = [
  {
    title: "Workshops for learners",
    text: "Hands-on sessions in the subjects we teach: Mathematics, Physical Sciences, Computer Science, Statistics and practical technology skills.",
  },
  {
    title: "Training for staff",
    text: "Practical training in AI tools, automation with n8n and programming, adapted from our bootcamps for your team.",
  },
  {
    title: "Bootcamps for your group",
    text: "Ask about running one of our bootcamps for your learners, students or staff.",
  },
  {
    title: "Partnerships",
    text: "Longer-term work with schools, universities and organisations. Tell us what you have in mind.",
  },
];

const steps = [
  "Tell us about your group, what you want them to learn and roughly how many people.",
  "We suggest a format and timing, and send you a quote.",
  "Once agreed, we confirm dates and prepare the sessions and materials.",
  "We deliver the training and follow up on what your group needs next.",
];

export default function ForOrganisations() {
  return (
    <>
      <Seo
        title="Training for Schools & Organisations | Ace the Academia"
        description="Workshops for learners, practical technology training for staff and partnerships with schools, universities and organisations, from Ace the Academia."
        path="/for-organisations"
      />

      <PageIntro
        eyebrow="For schools & organisations"
        title={<>Training for your learners <em className="accent">and your team.</em></>}
        lead="We run workshops for learners and practical technology training for staff, and we are open to longer-term partnerships with schools, universities and organisations."
      >
        <Status kind="open">● Taking enquiries</Status>
      </PageIntro>

      <section className="section section--cream">
        <div className="container">
          <div className="section-head">
            <h2>What we can offer</h2>
          </div>
          <div className="cols">
            {offers.map((o) => (
              <div className="mini" key={o.title}>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid align-start">
          <div className="col-6 stack">
            <h2>How it works</h2>
            <ol className="steps">
              {steps.map((s) => <li key={s}><span>{s}</span></li>)}
            </ol>
          </div>
          <div className="col-5 start-8 panel stack">
            <h2 style={{ fontSize: "1.6rem" }}>Start a conversation</h2>
            <p className="muted">Send us an enquiry on WhatsApp or by email. We reply to confirm the next steps.</p>
            <a href={whatsappLink(whatsappMessages.organisation)} target="_blank" rel="noreferrer" className="btn btn--primary" style={{ alignSelf: "flex-start" }}>
              Send an enquiry on WhatsApp
            </a>
            <p>
              Email: <a href={`mailto:${links.email}`}>{links.email}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section--tight section--cream section--rule-top">
        <div className="container">
          <p>
            Need automation or software built for your business rather than training? That is our sister company,{" "}
            <a href={links.acesoftwares} target="_blank" rel="noreferrer">AceSoftwares</a>.
          </p>
        </div>
      </section>
    </>
  );
}
