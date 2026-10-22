export default function SectionKicker({
  label,
  className = "",
  tone = "#0A6660",
}: {
  label: string;
  className?: string;
  tone?: string;
}) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="block h-0.5 w-7" style={{ backgroundColor: tone }} />
      <span
        className="font-mono text-[12px] uppercase tracking-[0.14em]"
        style={{ color: tone }}
      >
        {label}
      </span>
    </div>
  );
}
