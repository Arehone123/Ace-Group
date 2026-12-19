import PageIntro from "../components/PageIntro";
import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";
import { links, whatsappLink, whatsappMessages } from "../data/site";

/**
 * Registration chooser. The website stores nothing:
 * - tutoring and enquiries open WhatsApp with a pre-filled message;
 * - bootcamps are registered for on the bootcamp platform, which is the one
 *   bootcamp registration system.
 */
const choices = [
  {
    key: "tutoring",
    eyebrow: "Tutoring",
    title: "Register for tutoring",
    text: "For Grade 11, Grade 12, matric upgrade and university students. Group classes or one-on-one, online.",
    hint: "Have your grade or year, subject or module, and topic ready.",
    action: { label: "Register on WhatsApp", href: whatsappLink(whatsappMessages.tutoring) },
    more: { label: "See subjects and prices", to: "/tutoring" },
  },
  {
    key: "bootcamps",
    eyebrow: "Bootcamps",
    title: "Register for a bootcamp",
    text: "Bootcamp dates, curriculum, prices and registration are all on our bootcamp platform.",
    hint: "Completed a bootcamp? You can also verify a certificate there.",
    action: { label: "Go to the bootcamp platform", href: links.bootcamps },
    more: { label: "Verify a certificate", to: links.verifyCertificate, external: true },
  },
  {
    key: "enquiries",
    eyebrow: "Schools, organisations & questions",
    title: "Send an enquiry",
    text: "Interested in workshops for your learners or practical technology training for your staff? Or just have a question? Tell us what you need.",
    hint: "For training, include your organisation and roughly how many people.",
    action: { label: "Send an enquiry on WhatsApp", href: whatsappLink(whatsappMessages.organisation) },
    more: { label: "Other ways to contact us", to: "/contact" },
  },
];

export default function Register() {
  return (
    <>
      <Seo
        title="Register | Ace the Academia"
        description="Register for tutoring on WhatsApp, register for a bootcamp on our bootcamp platform, or send an enquiry about training for your school or organisation."
        path="/register"
      />
      <PageIntro
        eyebrow="Register"
        title="What would you like to register for?"
        lead="Tutoring and enquiries open WhatsApp with a message ready to complete and send. Bootcamp registration happens on our bootcamp platform."
      />

      <section className="section section--cream">
        <div className="container stack">
          <div className="choices">
            {choices.map((choice) => (
              <article className="choice register-choice" key={choice.key}>
                <p className="eyebrow">{choice.eyebrow}</p>
                <h2>{choice.title}</h2>
                <p>{choice.text}</p>
                <p className="small muted">{choice.hint}</p>
                <a href={choice.action.href} target="_blank" rel="noreferrer" className="btn btn--primary">
                  {choice.action.label}
                </a>
                {choice.more.external ? (
                  <a href={choice.more.to} target="_blank" rel="noreferrer" className="text-link">
                    {choice.more.label}
                  </a>
                ) : (
                  <RouteLink to={choice.more.to} className="text-link">
                    {choice.more.label}
                  </RouteLink>
                )}
              </article>
            ))}
          </div>

          <p className="small muted">
            This page does not store your details. WhatsApp only sends a message when you press send. Prefer email?
            Write to <a href={`mailto:${links.email}`}>{links.email}</a>. Read our{" "}
            <RouteLink to="/privacy-policy">privacy policy</RouteLink>.
          </p>
        </div>
      </section>
    </>
  );
}
