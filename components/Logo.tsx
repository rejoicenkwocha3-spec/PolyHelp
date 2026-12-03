export function LogoMark({ size = 36, dark = false }: { size?: number; dark?: boolean }) {
  const c = dark ? "#0a0d0f" : "#fff";
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path d="M13 44V20C13 11 19 6 27 6h2c8 0 13 5 13 12.5S37 31 29 31h-6" stroke={c} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 13.5v11.8a1 1 0 0 0 1.5.86l10-5.9a1 1 0 0 0 0-1.72l-10-5.9a1 1 0 0 0-1.5.86z" fill="#5fae4e" />
    </svg>
  );
}
export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark dark={dark} />
      <span className={`text-2xl font-semibold tracking-tight ${dark ? "text-ink" : "text-white"}`}>PolyHelp</span>
    </span>
  );
}
