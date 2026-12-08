"use client";
import { useRef, type ReactNode } from "react";

/**
 * Link em forma de cartão com luz que segue o mouse e leve inclinação 3D.
 * Só mexe em variáveis CSS (--mx, --my, --rx, --ry); o visual fica no CSS de quem usa.
 */
export function SpotlightCard({ href, className, children, ariaLabel }: { href: string; className?: string; children: ReactNode; ariaLabel?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--rx", `${((x - 0.5) * 5).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((0.5 - y) * 5).toFixed(2)}deg`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <a ref={ref} href={href} className={className} aria-label={ariaLabel} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </a>
  );
}
