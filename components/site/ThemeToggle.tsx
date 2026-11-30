"use client";
import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import s from "./layout.module.css";

type Theme = "light" | "dark";

/** Alterna claro/escuro. O novo tema se revela num círculo a partir do botão (View Transitions). */
export function ThemeToggle({ toDark, toLight }: { toDark: string; toLight: string }) {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => { setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"); }, []);

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem("ak-theme", next); } catch {}
      flushSync(() => setTheme(next));
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } };
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { apply(); return; }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("ak-theme-switching");
    const t = doc.startViewTransition(apply);
    t.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
    t.finished.finally(() => root.classList.remove("ak-theme-switching"));
  };

  const dark = theme === "dark";
  return (
    <button type="button" className={s.themeBtn} onClick={toggle} aria-label={dark ? toLight : toDark} title={dark ? toLight : toDark}>
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className={s.themeIcon} data-dark={dark}>
        <circle className={s.sunCore} cx="12" cy="12" r="5" />
        <g className={s.sunRays} strokeLinecap="round">
          <path d="M12 1.5v2.2M12 20.3v2.2M1.5 12h2.2M20.3 12h2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
        </g>
        <circle className={s.moonBite} cx="17" cy="8" r="5.2" />
      </svg>
    </button>
  );
}
