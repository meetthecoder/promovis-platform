export default function Eyebrow({
  index,
  label,
  className = "text-white/50",
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <span
      data-reveal="up"
      className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] ${className}`}
    >
      <span className="text-brand-light">({index})</span>
      {label}
    </span>
  );
}
