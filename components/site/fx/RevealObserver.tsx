"use client";
import { useEffect } from "react";

/**
 * Faz os elementos com [data-reveal] entrarem na tela ao rolar (o CSS fica em globals.css).
 * Sem JavaScript, a classe ak-js não existe e tudo aparece normalmente.
 */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])"));
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.setAttribute("data-in", "")); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.setAttribute("data-in", "");
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
