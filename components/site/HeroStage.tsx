"use client";
import { useEffect, useRef, type ReactNode } from "react";
import s from "./home.module.css";

/**
 * Palco do herói: três camadas (fundo, centro, frente) que se deslocam em profundidades
 * diferentes conforme o ponteiro. Animação ligada ao mouse, não à rolagem.
 */
export function HeroStage({ back, mid, front, caption }: { back: ReactNode; mid: ReactNode; front: ReactNode; caption: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--px", x.toFixed(3));
        el.style.setProperty("--py", y.toFixed(3));
      });
    };
    const leave = () => { el.style.setProperty("--px", "0"); el.style.setProperty("--py", "0"); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);

  return (
    <figure className={s.stageWrap}>
      <div ref={ref} className={s.stage}>
        <div className={s.stageGrid} aria-hidden="true" />
        <div className={`${s.layer} ${s.layerBack}`} aria-hidden="true"><div className={s.rise}>{back}</div></div>
        <div className={`${s.layer} ${s.layerMid}`}><div className={s.rise}>{mid}</div></div>
        <div className={`${s.layer} ${s.layerFront}`}><div className={s.rise}>{front}</div></div>
      </div>
      <figcaption className={s.stageCaption}>{caption}</figcaption>
    </figure>
  );
}
