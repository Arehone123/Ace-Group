import { company, links, navigation } from "../data/site";
import RouteLink from "./RouteLink";

const legal = [
  { label: "Privacy", to: "/privacy-policy" },
  { label: "Terms", to: "/terms-of-service" },
  { label: "Refunds", to: "/refund-policy" },
  { label: "Delivery", to: "/delivery-timeline" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer is-dark">
      <div className="container">
        <div className="grid">
          <div className="col-3">
            <img
              className="footer-logo"
              src="/brand/ace-logo-360.png"
              width="176"
              height="176"
              alt="Ace the Academia: Where Quality Education is Found"
              loading="lazy"
            />
            <p className="footer-tagline">{company.tagline}</p>
          </div>

          <div className="col-3">
            <h2>Contact</h2>
            <ul>
              <li><a href={`mailto:${links.email}`}>{links.email}</a></li>
              <li><a href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp {links.phone}</a></li>
              <li><a href={links.phoneHref}>Call {links.phone}</a></li>
              <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            </ul>
          </div>

          <div className="col-2">
            <h2>Explore</h2>
            <ul>
              {navigation.map((item) => (
                <li key={item.to}><RouteLink to={item.to}>{item.label}</RouteLink></li>
              ))}
              <li><RouteLink to="/register">Register</RouteLink></li>
            </ul>
          </div>

          <div className="col-4">
            <h2>Bootcamps</h2>
            <ul>
              <li><a href={links.bootcamps} target="_blank" rel="noreferrer">Bootcamp platform</a></li>
              <li><a href={links.verifyCertificate} target="_blank" rel="noreferrer">Verify a certificate</a></li>
            </ul>
            <div className="sister" style={{ marginTop: 24 }}>
              <strong>Need automation or software built for your business?</strong>
              Our sister company AceSoftwares builds business automation, AI solutions and software.
              <br />
              <a href={links.acesoftwares} target="_blank" rel="noreferrer">Visit AceSoftwares →</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {company.legalName}. {company.location}.</span>
          <ul aria-label="Legal">
            {legal.map((item) => (
              <li key={item.to}><RouteLink to={item.to}>{item.label}</RouteLink></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
