export default function CalculatorPage({ eyebrow = "HEALTH CALCULATOR", title, description, children, note }) {
  return (
    <main className="page-content">
      <div className="page-heading">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
      {note && <p className="disclaimer">{note}</p>}
    </main>
  );
}
