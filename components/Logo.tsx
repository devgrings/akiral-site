/** Marca Akiral: círculo de tinta com um "a" recortado em azul. */
export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <path d="M16 8.5a7.5 7.5 0 1 1 0 15z" fill="#2438FF" />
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
