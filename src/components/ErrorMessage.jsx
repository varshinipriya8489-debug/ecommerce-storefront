export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status-box error-box" role="alert">
      <p>{message || "Something went wrong while loading data."}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
