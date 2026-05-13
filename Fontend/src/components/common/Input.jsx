export default function Input({ className = "", label, error, ...props }) {
  return (
    <label className="block">
      {label ? <div className="mb-1 text-sm font-medium text-slate-700">{label}</div> : null}
      <input
        className={[
          "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none",
          "focus:border-slate-500 focus:ring-2 focus:ring-slate-200",
          error ? "border-red-400 focus:border-red-500 focus:ring-red-100" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? <div className="mt-1 text-xs text-red-600">{error}</div> : null}
    </label>
  );
}
