"use client";
import { useEffect, useRef, type ReactNode } from "react";
import s from "./home.module.css";

/**
 * Telas da capa (modelo em duas colunas, P21): notebook e celular em profundidades diferentes,
 * que se deslocam levemente com o ponteiro. Animação ligada ao mouse, não à rolagem.
 */
export function HeroDevices({ desk, phone, caption }: { desk: ReactNode; phone: ReactNode; caption: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { el.style.setProperty("--px", x.toFixed(3)); el.style.setProperty("--py", y.toFixed(3)); });
    };
    const leave = () => { el.style.setProperty("--px", "0"); el.style.setProperty("--py", "0"); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);

  return (
    <figure ref={ref} className={`${s.heroWork} ${s.heroDevices}`}>
      <div className={s.heroDesk}><div className={s.rise}>{desk}</div></div>
      <div className={s.heroPhone}><div className={s.rise}>{phone}</div></div>
      <figcaption className={s.heroCaption}>{caption}</figcaption>
    </figure>
  );
}
