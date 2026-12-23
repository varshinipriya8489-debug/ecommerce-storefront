export default function Loader({ label = "Loading products..." }) {
  return (
    <div className="status-box" role="status" aria-live="polite">
      <div className="spinner" />
      <p>{label}</p>
    </div>
  );
}
