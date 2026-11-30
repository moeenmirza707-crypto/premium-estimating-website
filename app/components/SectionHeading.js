export default function SectionHeading({ eyebrow, title, children, centered = false }) {
  return (
    <div className={`section-heading${centered ? " text-center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
