/** Page header: eyebrow, heading, optional lead and actions. */
export default function PageIntro({ eyebrow, title, lead, children, dark = false }) {
  return (
    <section className={`page-intro${dark ? " is-dark" : ""}`}>
      <div className="container stack">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children && <div className="btn-row">{children}</div>}
      </div>
    </section>
  );
}
