import { links } from "../data/site";
import RouteLink from "./RouteLink";

/** Fixed bottom bar on phones: the two things most visitors want. */
export default function StickyActions() {
  return (
    <div className="sticky-actions">
      <a className="btn btn--secondary" href={links.whatsapp} target="_blank" rel="noreferrer">
        WhatsApp us
      </a>
      <RouteLink className="btn btn--primary" to="/register">
        Register
      </RouteLink>
    </div>
  );
}
