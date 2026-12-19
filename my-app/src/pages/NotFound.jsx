import RouteLink from "../components/RouteLink";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found | Ace the Academia"
        description="This page could not be found. Return home, or explore tutoring and bootcamps from Ace the Academia."
        noindex
      />
      <section className="page-intro">
        <div className="container stack">
          <p className="eyebrow">Page not found</p>
          <h1>We couldn't find that page.</h1>
          <p className="lead">It may have moved. Try one of these instead.</p>
          <div className="btn-row">
            <RouteLink to="/" className="btn btn--primary">Home</RouteLink>
            <RouteLink to="/tutoring" className="btn btn--secondary">Tutoring</RouteLink>
            <RouteLink to="/events" className="btn btn--secondary">Bootcamps &amp; events</RouteLink>
          </div>
        </div>
      </section>
    </>
  );
}
