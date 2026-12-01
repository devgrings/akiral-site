"use client";
import { useEffect, useRef } from "react";
import s from "./home.module.css";

/**
 * Vídeo de fundo da capa (P24): a raposa 3D fica à direita do quadro 16:9 e o texto ocupa o
 * espaço livre à esquerda. Uma costura em ponto cruz separa o vídeo do fundo da página.
 * Começa ao carregar, sem som, em loop. Com "reduzir movimento", fica só o pôster parado.
 */
export function HeroVideo({ src, poster, webm }: { src: string; poster: string; webm?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => { if (reduce.matches) { v.pause(); v.removeAttribute("autoplay"); } else { v.play().catch(() => {}); } };
    apply();
    reduce.addEventListener("change", apply);
    // pausa quando a aba fica oculta, para não gastar bateria
    const vis = () => { if (document.hidden) v.pause(); else if (!reduce.matches) v.play().catch(() => {}); };
    document.addEventListener("visibilitychange", vis);
    return () => { reduce.removeEventListener("change", apply); document.removeEventListener("visibilitychange", vis); };
  }, []);

  /*
   * Desktop: o topo do vídeo fica na altura do começo do título (#titulo). Como o vídeo é absoluto, a coluna
   * da direita tem um espaçador ([data-hero-video-space]) com a altura que ele ocupa, para o que vem
   * depois (divisor e resumo) começar abaixo dele. As medidas viram variáveis CSS na capa.
   */
  useEffect(() => {
    const el = box.current;
    const wrap = el?.parentElement;
    const title = document.getElementById("titulo");
    const space = wrap?.querySelector<HTMLElement>("[data-hero-video-space]");
    if (!el || !wrap || !title || !space) return;
    const desktop = matchMedia("(min-width: 1001px)");
    const vars = ["--hero-video-top", "--hero-video-space"];
    const measure = () => {
      if (!desktop.matches) { vars.forEach((v) => wrap.style.removeProperty(v)); return; }
      const w = wrap.getBoundingClientRect();
      const top = title.getBoundingClientRect().top - w.top;
      const videoBottom = top + el.getBoundingClientRect().height;
      const spaceTop = space.getBoundingClientRect().top - w.top;
      wrap.style.setProperty("--hero-video-top", `${top}px`);
      wrap.style.setProperty("--hero-video-space", `${Math.max(0, videoBottom - spaceTop)}px`);
    };
    const ro = new ResizeObserver(measure);
    [wrap, title, el].forEach((n) => ro.observe(n));
    desktop.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => { ro.disconnect(); desktop.removeEventListener("change", measure); window.removeEventListener("resize", measure); };
  }, []);

  return (
    <div ref={box} className={s.heroVideo} aria-hidden="true">
      <video ref={ref} className={s.heroVideoEl} autoPlay muted loop playsInline preload="auto" poster={poster} disablePictureInPicture>
        {webm && <source src={webm} type="video/webm" />}
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
