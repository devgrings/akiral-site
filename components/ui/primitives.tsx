import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import s from "./primitives.module.css";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx(s.container, className)}>{children}</div>;
}

/* ── Button ─────────────────────────────────────────── */
type Variant = "primary" | "secondary" | "ghost" | "accent";
type BtnBase = { variant?: Variant; size?: "md" | "sm"; onDark?: boolean; children: ReactNode; className?: string };
type AsLink = BtnBase & { href: string; external?: boolean } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children">;
type AsButton = BtnBase & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", onDark, children, className } = props;
  const cls = cx(s.btn, s[variant], size === "sm" && s.sm, onDark && s.onDark, className);
  if (props.href !== undefined) {
    const { href, external, variant: _v, size: _s, onDark: _d, className: _c, ...rest } = props as AsLink;
    return (
      <a className={cls} href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  const { variant: _v, size: _s, onDark: _d, className: _c, type = "button", ...rest } = props as AsButton;
  return <button className={cls} type={type} {...rest}>{children}</button>;
}

export function TextLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a className={s.link} href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      {children}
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

/* ── Legenda técnica "fig." ─────────────────────────── */
export function Caption({ index, title, children, as: Tag = "p" }: { index?: string | number; title?: string; children?: ReactNode; as?: "p" | "span" | "h2" }) {
  return (
    <Tag className={s.caption}>
      {index !== undefined && <>fig. {String(index).padStart(2, "0")} — </>}
      {title && <b>{title}</b>}
      {title && children ? " · " : null}
      {children}
    </Tag>
  );
}

/* ── Cabeçalho de seção ─────────────────────────────── */
export function SectionHeader({ label, title, description, id }: { label: string; title: ReactNode; description?: ReactNode; id?: string }) {
  return (
    <header className={s.sectionHeader}>
      <span className={cx(s.shLabel, s.caption)}>{label}</span>
      <h2 className={s.shTitle} id={id}>{title}</h2>
      {description && <p className={s.shDesc}>{description}</p>}
    </header>
  );
}

/** Ênfase em serifa itálica (1–3 palavras por título). */
export function Em({ children }: { children: ReactNode }) {
  return <em className={s.em}>{children}</em>;
}
