import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";
import Status from "../components/Status";
import WhatsAppForm from "../components/WhatsAppForm";
import { SITE_URL, whatsappLink, whatsappMessages } from "../data/site";
import { pricing, tutoring, tutors } from "../data/tutoring";
import { formatRand } from "../lib/format";

const registerHref = whatsappLink(whatsappMessages.tutoring);

function ModuleTable({ caption, rows }) {
  return (
    <table className="module-table">
      <caption>{caption}</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.modules}>
            <th scope="row">
              <span className="code">{row.modules}</span>
              <span className="year">{row.year}</span>
            </th>
            <td>{row.support}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PriceBlock({ title, subjects, tiers, schedule, note }) {
  return (
    <div className="stack stack--tight">
      <h3 style={{ fontFamily: "var(--sans)", fontWeight: 600, fontSize: "1.3rem" }}>{title}</h3>
      <ul className="subject-list">
        {subjects.map((s) => <li key={s}>{s}</li>)}
      </ul>
      <div className="ledger">
        {tiers.map((t) => (
          <div className="ledger-row" key={t.label}>
            <span>{t.label}</span>
            <span><span className="price">{formatRand(t.price)}</span> <span className="small muted">{t.per}</span></span>
          </div>
        ))}
      </div>
      <p className="small muted">{schedule}. {note}</p>
    </div>
  );
}

// Structured data: the tutoring service, its two price levels and the tutors.
const tutoringJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Online tutoring",
  serviceType: "Tutoring",
  url: `${SITE_URL}/tutoring`,
  provider: { "@type": "EducationalOrganization", name: "Ace the Academia", url: `${SITE_URL}/` },
  areaServed: { "@type": "Country", name: "South Africa" },
  description: tutoring.intro,
  offers: [
    ...pricing.highSchool.tiers.map((t) => ({ "@type": "Offer", name: `High school ${t.label.toLowerCase()}`, price: t.price.replace(/\D/g, ""), priceCurrency: "ZAR" })),
    ...pricing.university.tiers.map((t) => ({ "@type": "Offer", name: `University ${t.label.toLowerCase()}`, price: t.price.replace(/\D/g, ""), priceCurrency: "ZAR" })),
  ],
};

export default function Tutoring() {
  return (
    <>
      <Seo
        title="Online Tutoring | Ace the Academia"
        description="Online tutoring for Grade 11, Grade 12, matric upgrades and university students. Maths, Maths Literacy, Physical Sciences, plus UWC Computer Science, Statistics and Mathematics. One-on-one, group classes and weekend bootcamps."
        path="/tutoring"
        jsonLd={tutoringJsonLd}
      />

      <section className="page-intro">
        <div className="container grid align-start">
          <div className="col-8 stack">
            <Status kind="open">● Taking students · Online · Zoom or Google Meet</Status>
            <h1>
              Online tutoring that helps you <em className="accent">understand your work.</em>
            </h1>
            <p className="lead">{tutoring.intro}</p>
            <div className="btn-row">
              <a href={registerHref} target="_blank" rel="noreferrer" className="btn btn--primary">Register on WhatsApp</a>
              <RouteLink to="/contact" className="btn btn--secondary">Ask a question</RouteLink>
            </div>
          </div>
          <nav className="col-3 start-10 stack stack--tight" aria-label="On this page" style={{ borderLeft: "3px solid var(--gold)", paddingLeft: 20 }}>
            <p className="eyebrow">On this page</p>
            <a href="#prices">Subjects and prices</a>
            <a href="#modules">University modules</a>
            <a href="#tutors">Your tutors</a>
            <a href="#how">How it works</a>
            <a href="#register">Register</a>
          </nav>
          <h2 className="visually-hidden">Who we support</h2>
          <div className="col-12 cols" style={{ marginTop: 16 }}>
            {tutoring.audiences.map((a) => (
              <div className="mini" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="prices" className="section section--cream">
        <div className="container">
          <div className="section-head">
            <h2>Subjects and prices</h2>
            <p className="small">{pricing.note}</p>
          </div>
          <div className="grid">
            <div className="col-6">
              <PriceBlock
                title="High school & matric"
                subjects={tutoring.highSchool.main}
                tiers={pricing.highSchool.tiers}
                schedule={pricing.highSchool.schedule}
                note={pricing.highSchool.note}
              />
            </div>
            <div className="col-6">
              <PriceBlock
                title="University"
                subjects={["Computer Science", "Statistics", "Mathematics (mainly 1st and 2nd year)"]}
                tiers={pricing.university.tiers}
                schedule={pricing.university.schedule}
                note={pricing.university.note}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="modules" className="section">
        <div className="container grid align-start">
          <div className="col-4 stack">
            <h2>University modules</h2>
            <p className="muted">{tutoring.university.note}</p>
            <p className="note">{tutoring.university.mathematics}</p>
          </div>
          <div className="col-7 start-6 stack" style={{ "--stack-gap": "36px" }}>
            <ModuleTable caption="Computer Science" rows={tutoring.university.computerScience} />
            <ModuleTable caption="Statistics" rows={tutoring.university.statistics} />
          </div>
        </div>
      </section>

      <section id="tutors" className="section section--cream">
        <div className="container">
          <div className="section-head">
            <h2>Your tutors</h2>
            <p className="serif-italic">{tutoring.team}</p>
          </div>
          <div className="tutors">
            {tutors.map((t) => (
              <article className="tutor" key={t.name}>
                <img className="tutor-photo" src={t.photo} alt={`${t.name}, ${t.role}`} width="150" height="150" loading="lazy" />
                <div>
                  <h3>{t.name}</h3>
                  <p className="role">{t.role}</p>
                  <dl className="facts">
                    <dt>Qualifications</dt>
                    <dd>{t.qualification}</dd>
                    <dt>Highlights</dt>
                    <dd>{t.highlight}</dd>
                    <dt>Teaches</dt>
                    <dd>{t.subjects}</dd>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Ways to learn</h2>
          </div>
          <div className="cols">
            {tutoring.types.map((type) => (
              <div className="mini" key={type.title}>
                <h3>{type.title}</h3>
                <p>{type.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="section section--rule-top">
        <div className="container grid align-start">
          <div className="col-6 stack">
            <h2>How the classes work</h2>
            <ul className="rule-list">
              {tutoring.howItWorks.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="col-6 stack">
            <h2>How to register</h2>
            <ol className="steps">
              {tutoring.register.map((item) => <li key={item}><span>{item}</span></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="section is-dark">
        <div className="container stack">
          <p className="eyebrow">Assignment guidance policy</p>
          <p className="pull" style={{ maxWidth: 940 }}>{tutoring.assignmentPolicy}</p>
        </div>
      </section>

      <section id="register" className="section">
        <div className="container grid align-start">
          <div className="col-5 stack">
            <h2>Before you message us</h2>
            <ol className="steps">
              {tutoring.whatToSend.map((item) => <li key={item}><span>{item}</span></li>)}
            </ol>
          </div>
          <div className="col-6 start-7 panel stack">
            <h2 style={{ fontSize: "1.6rem" }}>Register on WhatsApp</h2>
            <a href={registerHref} target="_blank" rel="noreferrer" className="btn btn--primary" style={{ alignSelf: "flex-start" }}>
              Open the registration message
            </a>
            <p className="small muted">Or write your own message:</p>
            <WhatsAppForm
              placeholder="Your grade or university year, subject or module, and the topic you need help with…"
              fallback={whatsappMessages.tutoring}
            />
          </div>
        </div>
      </section>
    </>
  );
}
