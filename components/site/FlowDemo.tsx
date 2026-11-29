"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button, DemoBadge } from "@/components/ui/primitives";
import { LogPanel, SystemCard } from "@/components/ui/system";
import type { Demo } from "@/content/dictionary";
import s from "./home.module.css";

type Labels = { badge: string; note: string; run: string; rerun: string };

/**
 * Demonstração executável de um fluxo (Território B).
 * Sem JS ou com movimento reduzido, mostra todas as etapas concluídas.
 */
export function FlowDemo({ demo, labels, layout = "stack", autoplay = false }: { demo: Demo; labels: Labels; layout?: "stack" | "grid"; autoplay?: boolean }) {
  const n = demo.steps.length;
  const [active, setActive] = useState(n); // n = tudo concluído (estado inicial seguro para SSR)
  const [ran, setRan] = useState(false);
  const timers = useRef<number[]>([]);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const run = useCallback(() => {
    clear();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setActive(n); setRan(true); return; }
    setActive(0);
    for (let i = 1; i <= n; i++) timers.current.push(window.setTimeout(() => setActive(i), i * 850));
    setRan(true);
  }, [n]);

  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(run, 400);
    return () => { clearTimeout(t); clear(); };
  }, [autoplay, run]);
  useEffect(() => clear, []);

  const state = (i: number) => (i === active ? "active" : i > active ? "dim" : "default");
  const running = active < n;

  return (
    <div className={s.demo} aria-label={`${labels.badge}: ${demo.name}`}>
      <div className={s.demoTop}>
        <DemoBadge>{labels.badge}</DemoBadge>
        <Button variant="accent" size="sm" onClick={run} disabled={running} aria-live="polite">
          ▶ {ran ? labels.rerun : labels.run}
        </Button>
      </div>
      <div className={layout === "grid" ? s.demoGrid : s.demoStack}>
        <ol className={layout === "grid" ? s.stepsGrid : s.stepsStack}>
          {demo.steps.map((st, i) => (
            <li key={st.label} className={s.stepItem}>
              <SystemCard label={st.label} meta={layout === "grid" ? String(i + 1).padStart(2, "0") : undefined} tone={i === 1 && layout === "stack" ? "dark" : "light"} state={state(i)}>
                <p className={s.stepTitle}>{st.title}</p>
                <p className={s.stepDetail}>{st.detail}</p>
              </SystemCard>
              {layout === "stack" && i < n - 1 && <span className={`${s.connector} ${i < active ? s.connectorOn : ""}`} aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <LogPanel
          title={demo.name.toLowerCase()}
          meta={labels.badge.toLowerCase()}
          visible={Math.min(active + 1, n)}
          lines={demo.steps.map((st, i) => ({ time: `09:41:${String(2 + i * 3).padStart(2, "0")}`, text: st.log, ok: st.ok }))}
        />
      </div>
      <p className={s.demoNote}>{labels.note}</p>
    </div>
  );
}
