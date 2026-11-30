"use client";
import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import s from "./interactive.module.css";

export type TabItem = { id: string; label: string; content: ReactNode };

/** Abas acessíveis (WAI-ARIA): setas ←/→, Home/End, foco itinerante. */
export function Tabs({ items, label, onDark = false, index, onIndexChange }: { items: TabItem[]; label: string; onDark?: boolean; index?: number; onIndexChange?: (i: number) => void }) {
  const [internal, setInternal] = useState(0);
  const active = index ?? internal;
  const setActive = (i: number) => { onIndexChange?.(i); if (index === undefined) setInternal(i); };
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<CSSProperties>({ opacity: 0 });

  // indicador que desliza até a aba ativa
  useLayoutEffect(() => {
    const place = () => {
      const b = refs.current[active];
      if (!b) return;
      setPill({ opacity: 1, width: b.offsetWidth, height: b.offsetHeight, transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)` });
    };
    place();
    const ro = new ResizeObserver(place);
    if (list.current) ro.observe(list.current);
    return () => ro.disconnect();
  }, [active]);

  const focus = (i: number) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    refs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") focus(active + 1);
    else if (e.key === "ArrowLeft") focus(active - 1);
    else if (e.key === "Home") focus(0);
    else if (e.key === "End") focus(items.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div>
      <div ref={list} role="tablist" aria-label={label} className={`${s.tablist} ${onDark ? s.onDark : ""}`} onKeyDown={onKey}>
        <span className={s.pill} style={pill} aria-hidden="true" />
        {items.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            id={`${base}-tab-${t.id}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${t.id}`}
            tabIndex={i === active ? 0 : -1}
            className={s.tab}
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {items.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`${base}-panel-${t.id}`} aria-labelledby={`${base}-tab-${t.id}`} hidden={i !== active} tabIndex={0} className={s.panel}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
