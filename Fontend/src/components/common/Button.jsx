export default function Button({ className = "", variant = "primary", ...props }) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800",
    ghost: "bg-transparent text-slate-800 hover:bg-slate-100",
    danger: "bg-red-600 text-white hover:bg-red-500",
    outline: "border border-slate-300 text-slate-800 hover:bg-slate-50",
  };
  return <button className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props} />;
}
