import s from "./layout.module.css";

/**
 * Logo original da Akiral (P20): "Akiral" com o arco e o quadrado laranja.
 * Duas versões do mesmo arquivo: letras claras (tema escuro) e escuras (tema claro).
 */
export function LogoImage({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={`${s.logoImg} ${onDark ? s.logoOnDark : ""} ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/akiral-logo-light.png" alt="" width={947} height={405} className={s.logoLight} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/akiral-logo-dark.png" alt="" width={947} height={405} className={s.logoDark} />
    </span>
  );
}

export function Logo({ href, label = "Akiral" }: { href: string; label?: string }) {
  return (
    <a href={href} aria-label={label} className={s.logo}>
      <LogoImage />
    </a>
  );
}
