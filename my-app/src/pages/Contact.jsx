import PageIntro from "../components/PageIntro";
import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";
import WhatsAppForm from "../components/WhatsAppForm";
import { links } from "../data/site";

const methods = [
  { label: "WhatsApp", value: links.phone, href: links.whatsapp, external: true, text: "Fastest for tutoring, quick questions and follow-ups." },
  { label: "Email", value: links.email, href: `mailto:${links.email}`, text: "Best for proposals, documents and formal enquiries." },
  { label: "Bootcamps", value: "Bootcamp platform", href: links.bootcamps, external: true, text: "Bootcamp dates, registration and certificate verification." },
  { label: "LinkedIn", value: "Ace the Academia", href: links.linkedin, external: true, text: "Company news and updates." },
];

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Ace the Academia"
        description="Contact Ace the Academia on WhatsApp or by email about tutoring, bootcamps, training for schools and organisations, or anything else."
        path="/contact"
      />

      <PageIntro
        eyebrow="Contact"
        title="Let's start a conversation."
        lead="Questions about tutoring, bootcamps, training for your school or organisation, or anything else: we reply on WhatsApp and by email."
      />

      <section className="section section--cream">
        <div className="container grid align-start">
          <dl className="col-6 contact-list">
            {methods.map((m) => (
              <div key={m.label}>
                <dt className="eyebrow">{m.label}</dt>
                <dd>
                  <a href={m.href} {...(m.external ? { target: "_blank", rel: "noreferrer" } : {})}>{m.value}</a>
                  <p className="small muted">{m.text}</p>
                </dd>
              </div>
            ))}
          </dl>
          <div className="col-5 start-8 panel stack">
            <h2 style={{ fontSize: "1.6rem" }}>Send us a WhatsApp message</h2>
            <WhatsAppForm />
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <p className="muted">
            Ready to sign up? Go to <RouteLink to="/register">Register</RouteLink>. For business automation or software,
            contact our sister company, <a href={links.acesoftwares} target="_blank" rel="noreferrer">AceSoftwares</a>.
          </p>
        </div>
      </section>
    </>
  );
}
