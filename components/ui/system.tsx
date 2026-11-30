import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import s from "./system.module.css";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/* ── Cartão de sistema: um módulo ou etapa ─────────── */
export function SystemCard({
  label, meta, tone = "light", state = "default", className, children,
}: { label: string; meta?: ReactNode; tone?: "light" | "dark"; state?: "default" | "dim" | "active"; className?: string; children: ReactNode }) {
  return (
    <div className={cx(s.card, tone === "dark" && s.dark, state === "dim" && s.dim, state === "active" && s.active, className)}>
      <div className={s.cardHead}><span>{label}</span>{meta && <span>{meta}</span>}</div>
      {children}
    </div>
  );
}

/* ── Conexão entre sistemas ─────────────────────────── */
export function FlowLine({ width = 240, height = 40, d, active = false, label }: { width?: number; height?: number; d?: string; active?: boolean; label?: string }) {
  const path = d ?? `M0 ${height / 2} C${width * 0.4} ${height / 2} ${width * 0.6} ${height / 2} ${width} ${height / 2}`;
  return (
    <svg className={s.flow} width={width} height={height} viewBox={`0 0 ${width} ${height}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <path className={cx(s.wire, active && s.wireActive)} d={path} />
    </svg>
  );
}

/* ── Painel de execução ─────────────────────────────── */
export type LogLine = { time: string; text: ReactNode; ok?: boolean };
export function LogPanel({ title = "execução", meta = "demo", lines, visible }: { title?: string; meta?: string; lines: LogLine[]; visible?: number }) {
  return (
    <div className={s.log} role="log" aria-live="polite">
      <div className={s.logHead}><span>{title}</span><span className={s.logOk}>{meta}</span></div>
      {lines.map((l, i) => (
        <div key={l.time + i} className={cx(s.logLine, visible !== undefined && i >= visible && s.logHidden)}>
          <span className={s.logTime}>{l.time}</span>
          {l.ok ? <span className={s.logOk}>✓ {l.text}</span> : l.text}
        </div>
      ))}
    </div>
  );
}

/* ── Molduras de dispositivo (sempre com captura real) ─ */
type Shot = { src: string | StaticImageData; alt: string; width?: number; height?: number; priority?: boolean };

export function BrowserFrame({ url, src, alt, width = 1280, height = 800, priority, note }: Shot & { url?: string; note?: string }) {
  return (
    <div className={s.browser}>
      <div className={s.browserBar} aria-hidden="true"><i /><i /><i />{url && <span>{url}</span>}</div>
      <Image className={s.shot} src={src} alt={alt} width={width} height={height} sizes="(max-width: 900px) 100vw, 60vw" priority={priority} fetchPriority={priority ? "high" : undefined} />
      {note && <SampleNote inBar>{note}</SampleNote>}
    </div>
  );
}

/**
 * Selo avisando que os números da captura são de exemplo (P22). Na moldura de navegador fica
 * na barra do topo, visível junto com os números; nas imagens soltas, no canto inferior
 * esquerdo (o pai precisa de position: relative).
 */
export function SampleNote({ children, inBar }: { children: ReactNode; inBar?: boolean }) {
  return <span className={cx(s.note, inBar && s.noteBar)}>{children}</span>;
}

export function PhoneFrame({ src, alt, width = 390, height = 844 }: Shot) {
  return (
    <div className={s.phone}>
      <Image className={s.shot} src={src} alt={alt} width={width} height={height} sizes="180px" />
    </div>
  );
}
