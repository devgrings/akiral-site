/**
 * Marca Akiral — "Ápice": um A de dois traços em que a barra do meio
 * vira um ponto azul (o agente trabalhando no centro da estrutura).
 * Os traços usam a cor do texto; o ponto usa --logo-dot.
 */
export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M7 35 20 6l13 29"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="25.5" r="4.6" style={{ fill: "var(--logo-dot, #2438FF)" }} />
    </svg>
  );
}

export function Logo() {
  return (
    <a className="logo" href="#" aria-label="Akiral — início">
      <LogoMark />
      akiral
    </a>
  );
}
