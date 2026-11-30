"use client";
import { useEffect, useRef } from "react";
import s from "./home.module.css";

/**
 * Vídeo de fundo da capa (P24): a raposa 3D fica à direita do quadro 16:9 e o texto ocupa o
 * espaço livre à esquerda. Um degradê funde o vídeo com o fundo da página nos dois temas.
 * Começa ao carregar, sem som, em loop. Com "reduzir movimento", fica só o pôster parado.
 */
export function HeroVideo({ src, poster, webm }: { src: string; poster: string; webm?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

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

  return (
    <div className={s.heroVideo} aria-hidden="true">
      <video ref={ref} className={s.heroVideoEl} autoPlay muted loop playsInline preload="auto" poster={poster} disablePictureInPicture>
        {webm && <source src={webm} type="video/webm" />}
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
