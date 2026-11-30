import s from "./layout.module.css";

/**
 * Logo da Akiral (P25): "Akiral" com a raposa deitada sobre o "ıra"; a cauda é o arco laranja.
 * Duas versões do mesmo desenho: letras claras (tema escuro) e escuras (tema claro).
 * Arquivos em WebP no tamanho de uso (3x a altura exibida); o nome tem versão porque
 * /brand é servido com cache longo.
 */
const srcs = (tone: "light" | "dark") => ({
  src: `/brand/akiral-logo-${tone}-68.v3.webp`,
  // base de 34 px de altura (o maior uso, no rodapé): 1x, 2x e 3x
  srcSet: `/brand/akiral-logo-${tone}-34.v3.webp 1x, /brand/akiral-logo-${tone}-68.v3.webp 2x, /brand/akiral-logo-${tone}-102.v3.webp 3x`,
});

/** `eager` no cabeçalho (carrega já, sem disputar prioridade com a imagem principal); `lazy` no rodapé. */
export function LogoImage({ className, onDark = false, eager = false }: { className?: string; onDark?: boolean; eager?: boolean }) {
  const load = { loading: eager ? "eager" : "lazy" } as const;
  return (
    <span className={`${s.logoImg} ${onDark ? s.logoOnDark : ""} ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...srcs("light")} alt="" width={77} height={34} decoding="async" className={s.logoLight} {...load} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...srcs("dark")} alt="" width={77} height={34} decoding="async" className={s.logoDark} {...load} />
    </span>
  );
}

export function Logo({ href, label = "Akiral" }: { href: string; label?: string }) {
  return (
    <a href={href} aria-label={label} className={s.logo}>
      <LogoImage eager />
    </a>
  );
}
