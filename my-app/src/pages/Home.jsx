import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";
import Status from "../components/Status";
import UpcomingBootcamps from "../components/UpcomingBootcamps";
import { company, links, offers } from "../data/site";
import { pricing, tutors } from "../data/tutoring";
import { formatRand } from "../lib/format";

const doorways = [
  {
    title: "Tutoring",
    text: "Grade 11 to university. From R550 a month.",
    status: { kind: "open", label: "● Taking students" },
    to: "/tutoring",
    cta: "See subjects",
  },
  {
    title: "Bootcamps",
    text: "AI, automation and programming, live and practical.",
    status: { kind: "open", label: "● On our bootcamp platform" },
    to: "/events",
    cta: "See bootcamps",
  },
  {
    title: "Educational technology",
    text: "Learning tools built from what we see in class.",
    status: { kind: "dev", label: "○ In development" },
    to: "/edtech",
    cta: "What we're building",
  },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Ace the Academia | Education for school, university and the workplace"
        description="Ace the Academia is a South African education and educational technology company: online tutoring for high school and university students, practical technology bootcamps, and learning tools in development."
        path="/"
      />

      <section className="section--tight">
        <div className="container grid align-center">
          <div className="col-7 stack">
            <p className="eyebrow">Education · Practical skills · Educational technology</p>
            <h1>
              Education for school, university <em className="accent">and the workplace.</em>
            </h1>
            <p className="lead">
              {company.name} is a South African education and educational technology company. We tutor high school
              and university students, run practical technology bootcamps, and are developing digital learning tools.
            </p>
            <div className="doorways">
              {doorways.map((d) => (
                <RouteLink to={d.to} className="doorway" key={d.title}>
                  <Status kind={d.status.kind}>{d.status.label}</Status>
                  <strong>{d.title}</strong>
                  <span>{d.text}</span>
                  <span className="text-link">{d.cta}</span>
                </RouteLink>
              ))}
            </div>
          </div>
          <div className="col-4 start-9">
            <figure className="brand-panel" style={{ margin: 0 }}>
              <img src="/brand/ace-logo-360.png" width="340" height="340" alt="The Ace the Academia logo: a gold academy building over a graduation cap and books" />
              <figcaption>Established {company.established} · {company.location}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="whats-on is-dark">
        <div className="container">
          <p>
            <span className="eyebrow">Bootcamps</span>
            Dates, prices and registration for current bootcamps are on our bootcamp platform.
          </p>
          <a href={links.bootcamps} target="_blank" rel="noreferrer" className="text-link">
            Browse bootcamps
          </a>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Everything we offer, and where it stands</h2>
          </div>
          <div className="offer-index">
            {offers.map((offer, index) => (
              <RouteLink to={offer.to} className="offer-row" key={offer.key}>
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
                <span className="title">{offer.title}</span>
                <span className="desc">{offer.text}</span>
                <Status kind={offer.status.kind}>{offer.status.label}</Status>
                <span className="arrow" aria-hidden="true">→</span>
              </RouteLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container grid align-start">
          <div className="col-5 stack">
            <p className="eyebrow">Tutoring</p>
            <h2>
              Understand the work, <em>not just the answer.</em>
            </h2>
            <p className="muted">
              Online classes on Zoom or Google Meet. Mathematics, Mathematical Literacy and Physical Sciences at
              school; Computer Science, Statistics and Mathematics at university.
            </p>
            <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
              {tutors.map((t) => (
                <img key={t.name} src={t.photo} alt={t.name} width="76" height="76" className="tutor-photo" style={{ width: 76, height: 76 }} loading="lazy" />
              ))}
              <span className="small muted" style={{ maxWidth: 260 }}>
                Taught by our founder and co-founder, both Computer Science graduates of UWC.
              </span>
            </div>
          </div>
          <div className="col-6 start-7 stack">
            <table className="price-table">
              <caption className="eyebrow">Per student, per month</caption>
              <thead>
                <tr>
                  <th scope="col"><span className="visually-hidden">Level</span></th>
                  <th scope="col">Group classes</th>
                  <th scope="col">One-on-one</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    High school &amp; matric
                    <br />
                    <span className="small muted">{pricing.highSchool.schedule}</span>
                  </th>
                  <td className="price">{formatRand(pricing.highSchool.tiers[0].price)}</td>
                  <td className="price">{formatRand(pricing.highSchool.tiers[1].price)}</td>
                </tr>
                <tr>
                  <th scope="row">
                    University
                    <br />
                    <span className="small muted">{pricing.university.schedule}</span>
                  </th>
                  <td className="price">{formatRand(pricing.university.tiers[0].price)}</td>
                  <td className="price">{formatRand(pricing.university.tiers[1].price)}</td>
                </tr>
              </tbody>
            </table>
            <RouteLink to="/tutoring" className="text-link">Subjects, modules, tutors and how to register</RouteLink>
          </div>
        </div>
      </section>

      <section className="section is-dark">
        <div className="container grid align-start">
          <div className="col-5 stack">
            <p className="eyebrow">Bootcamps &amp; short courses</p>
            <h2>Learn it by building it.</h2>
            <p className="lead">
              Live, practical programmes in AI, automation and programming. Browse current bootcamps, register and
              verify certificates on our bootcamp platform.
            </p>
            <div className="btn-row">
              <a href={links.bootcamps} target="_blank" rel="noreferrer" className="btn btn--gold">Browse bootcamps</a>
              <RouteLink to="/events" className="btn btn--light">How bootcamps work</RouteLink>
            </div>
          </div>
          <div className="col-6 start-7">
            <UpcomingBootcamps limit={3} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid align-start">
          <div className="col-6 stack">
            <Status kind="dev">○ Educational technology · In development</Status>
            <h2>What we're building</h2>
            <p className="muted">
              Technology is part of how we teach. We are developing digital tools that grow out of our own classes:
              ways to practise, get feedback and see progress.
            </p>
            <RouteLink to="/edtech" className="text-link">More about our educational technology</RouteLink>
          </div>
          <div className="col-5 start-8 callout stack stack--tight">
            <p style={{ fontWeight: 600 }}>Schools, educators and testers</p>
            <p className="muted">Want to try early versions, or tell us what your learners need?</p>
            <RouteLink to="/edtech#early-access" className="btn btn--secondary" style={{ alignSelf: "flex-start" }}>
              Register interest
            </RouteLink>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container grid align-center">
          <div className="col-7 stack">
            <p className="eyebrow">For schools &amp; organisations</p>
            <p className="pull" style={{ fontStyle: "normal" }}>
              Workshops for your learners. Practical technology training for your staff. Tell us what you need.
            </p>
            <RouteLink to="/for-organisations" className="text-link">Training for organisations</RouteLink>
          </div>
          <div className="col-4 start-9 stack stack--tight" style={{ borderLeft: "3px solid var(--gold)", paddingLeft: 24 }}>
            <p className="eyebrow">About</p>
            <p>
              Founded in {company.established} by Arehone Matodzi, founder, and Mayimunah Nagayi, co-founder.
            </p>
            <RouteLink to="/about" className="text-link">Our story</RouteLink>
          </div>
        </div>
      </section>
    </>
  );
}
