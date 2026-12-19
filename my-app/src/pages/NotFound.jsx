import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found | Ace the Academia"
        description="This page could not be found. Return home, or explore tutoring and bootcamps from Ace the Academia."
      />
      <section className="not-found">
        <p className="eyebrow">Page not found</p>
        <h1>We couldn't find that page.</h1>
        <p>Return home, or explore tutoring and bootcamps.</p>
        <div className="center-actions">
          <RouteLink to="/" className="btn btn-primary">Go Home</RouteLink>
          <RouteLink to="/tutoring" className="btn btn-secondary">Tutoring</RouteLink>
        </div>
      </section>
    </>
  );
}
