export default function ResultCard({ label, value, detail }) {
  return (
    <div className="result-card">
      <span>{label}</span>
      <strong>{value}</strong>
      {detail && <small>{detail}</small>}
    </div>
  );
}
