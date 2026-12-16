export default function Field({ label, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block font-semibold text-ink">{label}</span>
      {children}
    </label>
  );
}

