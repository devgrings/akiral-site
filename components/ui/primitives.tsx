import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import s from "./primitives.module.css";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx(s.container, className)}>{children}</div>;
}

/* ── Button ─────────────────────────────────────────── */
type Variant = "primary" | "secondary" | "ghost" | "accent";
type Icon = "arrow" | "external" | "down" | "none";
type BtnBase = { variant?: Variant; size?: "md" | "sm"; onDark?: boolean; icon?: Icon; children: ReactNode; className?: string };

/** Ícones de 16px desenhados no traço do texto; o movimento no hover fica no CSS. */
function BtnIcon({ kind }: { kind: Exclude<Icon, "none"> }) {
  const d = kind === "external" ? "M4.5 11.5 11.5 4.5M5.5 4.5h6v6" : kind === "down" ? "M8 3.5v9M4 8.5l4 4 4-4" : "M3.5 8h9M8.5 4l4 4-4 4";
  return (
    <svg className={s.icon} data-kind={kind} viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}
type AsLink = BtnBase & { href: string; external?: boolean } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children">;
type AsButton = BtnBase & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", onDark, children, className } = props;
  const cls = cx(s.btn, s[variant], size === "sm" && s.sm, onDark && s.onDark, className);
  if (props.href !== undefined) {
    const { href, external, icon, variant: _v, size: _s, onDark: _d, className: _c, ...rest } = props as AsLink;
    // link externo leva a seta diagonal, a não ser que o chamador escolha outro ícone
    const kind = icon ?? (external ? "external" : "none");
    return (
      <a className={cls} href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})} {...rest}>
        <span className={s.label}>{children}</span>
        {kind !== "none" && <BtnIcon kind={kind} />}
      </a>
    );
  }
  const { icon = "none", variant: _v, size: _s, onDark: _d, className: _c, type = "button", ...rest } = props as AsButton;
  return (
    <button className={cls} type={type} {...rest}>
      <span className={s.label}>{children}</span>
      {icon !== "none" && <BtnIcon kind={icon} />}
    </button>
  );
}

export function TextLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a className={s.link} href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      {children}
      {external && <span className={s.linkExt} aria-hidden="true">↗</span>}
    </a>
  );
}

/* ── Badge ──────────────────────────────────────────── */
export function Badge({ tone = "neutral", children }: { tone?: "demo" | "neutral" | "accent"; children: ReactNode }) {
  return <span className={cx(s.badge, tone === "demo" ? s.demo : tone === "accent" ? s.accentTone : s.neutral)}>{children}</span>;
}

/** Selo obrigatório em toda simulação (F3). */
export function DemoBadge({ children = "Demonstração" }: { children?: ReactNode }) {
  return <Badge tone="demo">● {children}</Badge>;
}

/* ── Status ─────────────────────────────────────────── */
export function StatusDot({ state = "active", label }: { state?: "active" | "idle" | "error"; label?: string }) {
  const dot = <span className={cx(s.dot, s[state])} aria-hidden="true" />;
  return label ? <span className={s.status}>{dot}{label}</span> : dot;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className={s.eyebrow}><StatusDot />{children}</span>;
}

/* ── Rótulo curto (tipo do projeto, nome de bloco, legenda) ── */
export function Caption({ title, children, as: Tag = "p" }: { title?: string; children?: ReactNode; as?: "p" | "span" | "h2" }) {
  return (
    <Tag className={s.caption}>
      {title && <b>{title}</b>}
      {title && children ? " · " : null}
      {children}
    </Tag>
  );
}

/* ── Cabeçalho de seção: título e, se houver, uma linha de apoio ── */
export function SectionHeader({ title, description, id }: { title: ReactNode; description?: ReactNode; id?: string }) {
  return (
    <header className={s.sectionHeader}>
      <h2 className={s.shTitle} id={id}>{title}</h2>
      {description && <p className={s.shDesc}>{description}</p>}
    </header>
  );
}

/** Ênfase em serifa itálica (1–3 palavras por título). */
export function Em({ children }: { children: ReactNode }) {
  return <em className={s.em}>{children}</em>;
}
