import RouteLink from "../../components/RouteLink";
import Seo from "../../components/Seo";
import { legalPages } from "../../data/legal";

const legalNav = [legalPages.privacy, legalPages.terms, legalPages.refund, legalPages.delivery];

export default function LegalLayout({ page }) {
  return (
    <>
      <Seo
        title={`${page.title} | Ace the Academia`}
        description={`${page.title} for Ace the Academia. ${page.updated}.`}
        path={page.path}
      />
      <section className="page-intro">
        <div className="container stack stack--tight">
          <p className="eyebrow">Legal</p>
          <h1>{page.title}</h1>
          <p className="muted">{page.updated} · Ace the Academia · South Africa</p>
        </div>
      </section>

      <section className="section section--rule-top">
        <div className="container grid align-start">
          <nav className="col-3 legal-nav" aria-label="Legal pages">
            {legalNav.map((item) => (
              <RouteLink
                key={item.path}
                to={item.path}
                aria-current={item.path === page.path ? "page" : undefined}
              >
                {item.title}
              </RouteLink>
            ))}
          </nav>
          <article className="col-8 start-5 legal">
            {page.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.list && (
                  <ul>
                    {section.list.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
