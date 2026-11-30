"use client";
import { useEffect, useState } from "react";
import s from "./home.module.css";

type Phase = { name: string; steps: string; text: string };

/**
 * As quatro fases se acendem em sequência, como um processo rodando.
 * Pausa com o mouse em cima ou foco; parado para quem prefere menos movimento.
 */
export function ApproachSteps({ phases }: { phases: Phase[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => { setStill(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (paused || still) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % phases.length), 3200);
    return () => clearTimeout(id);
  }, [active, paused, still, phases.length]);

  return (
    <ol
      className={s.steps}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {phases.map((p, i) => (
        <li key={p.name} className={s.step} data-active={!still && i === active} data-done={!still && i < active} onMouseEnter={() => setActive(i)}>
          <span className={s.stepBar} aria-hidden="true"><i key={`${i}-${active}`} /></span>
          <span className={s.stepNum}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className={s.stepName}>{p.name}</h3>
          <p className={s.stepText}>{p.text}</p>
        </li>
      ))}
    </ol>
  );
}
