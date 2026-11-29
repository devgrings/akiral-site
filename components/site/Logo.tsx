/** Símbolo Ápice (I2): A de dois traços com o ponto de sinal no lugar da barra. */
export function ApiceMark({ size = 24, dot = "var(--ak-color-accent)" }: { size?: number; dot?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M7 35 20 6l13 29" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="25.5" r="4.6" style={{ fill: dot }} />
    </svg>
  );
}

export function Logo({ href, label = "Akiral" }: { href: string; label?: string }) {
  return (
    <a href={href} aria-label={label} style={{ display: "inline-flex", alignItems: "center", gap: 9, fontWeight: 600, fontSize: 21, letterSpacing: "-0.045em", lineHeight: 1, color: "inherit", textDecoration: "none" }}>
      <ApiceMark />
      akiral
    </a>
  );
}
