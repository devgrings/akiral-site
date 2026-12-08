"use client";
import { useEffect, useState, type CSSProperties } from "react";
import type { Dictionary } from "@/content/dictionary";
import x from "./startup.module.css";

type A = Dictionary["approach"];

const slug = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "-");

/**
 * Como trabalhamos, como um processo rodando: a trilha com as quatro fases em cima e um
 * terminal que executa a fase ativa linha a linha. Ao terminar, passa para a próxima.
 * Pausa com mouse, foco ou botão; com "reduzir movimento", mostra tudo parado.
 */
export function ApproachPipeline({ a }: { a: A }) {
  const n = a.phases.length;
  const [active, setActive] = useState(0);
  const [lines, setLines] = useState(0);
  const [hover, setHover] = useState(false);
  const [user, setUser] = useState(false);
  const [still, setStill] = useState(false);
  const paused = hover || user || still;
  const phase = a.phases[active];
  const total = phase.log.length;

  useEffect(() => { setStill(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  useEffect(() => {
    if (still) { setLines(total); return; }
    if (paused) return;
    const done = lines >= total;
    const id = setTimeout(() => {
      if (done) { setActive((v) => (v + 1) % n); setLines(0); } else setLines((l) => l + 1);
    }, done ? 1900 : lines === 0 ? 500 : 720);
    return () => clearTimeout(id);
  }, [lines, total, paused, still, n]);

  const go = (i: number) => { setActive(i); setLines(still ? a.phases[i].log.length : 0); };
  const progress = (active + Math.min(lines, total) / total) / n;

  return (
    <div
      className={x.pipe}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ "--p": progress } as CSSProperties}
    >
      <div className={x.track} role="tablist" aria-label={a.title}>
        <span className={x.trackLine} aria-hidden="true"><i /></span>
        {a.phases.map((p, i) => (
          <button
            key={p.name}
            role="tab"
            aria-selected={i === active}
            className={x.trackNode}
            data-state={i < active ? "done" : i === active ? "active" : "idle"}
            onClick={() => go(i)}
          >
            <span className={x.trackDot} aria-hidden="true">{i < active ? "✓" : String(i + 1).padStart(2, "0")}</span>
            <span className={x.trackName}>{p.name}</span>
            <span className={x.trackSub}>{p.steps}</span>
          </button>
        ))}
      </div>

      <div className={x.pipeStage} role="tabpanel">
        <div className={x.pipeInfo} key={active}>
          <span className={x.pipeNum}>{String(active + 1).padStart(2, "0")}<small>/{String(n).padStart(2, "0")}</small></span>
          <h3 className={x.pipeName}>{phase.name}</h3>
          <p className={x.pipeText}>{phase.text}</p>
          <button className={x.pipeToggle} onClick={() => setUser((u) => !u)} aria-pressed={user}>
            {user ? <>▶ {a.play}</> : <>❚❚ {a.pause}</>}
          </button>
        </div>
        <div className={x.term} aria-live="polite">
          <div className={x.termBar}>
            <span className={x.termDots} aria-hidden="true"><i /><i /><i /></span>
            <span>akiral — {slug(phase.name)}</span>
            <span className={lines >= total ? x.termOk : x.termRun}>{lines >= total ? a.done : a.run}</span>
          </div>
          <div className={x.termBody}>
            <p className={x.termCmd}><b>$</b> akiral {slug(phase.name)} --{slug(phase.steps)}</p>
            {phase.log.slice(0, lines).map((l, i) => {
              const last = i === total - 1;
              return <p key={`${active}-${i}`} className={last ? x.termDone : x.termLine}>{last ? "✓" : "→"} {l}</p>;
            })}
            {lines < total && <span className={x.caret} aria-hidden="true" />}
          </div>
          <span className={x.termProg} aria-hidden="true"><i style={{ width: `${(Math.min(lines, total) / total) * 100}%` }} /></span>
        </div>
      </div>
    </div>
  );
}
