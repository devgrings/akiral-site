"use client";
import { useEffect, useState } from "react";
import x from "./startup.module.css";

/**
 * Índice fixo na lateral (telas largas): um traço por seção da home. O traço da seção
 * em que a pessoa está cresce e mostra o nome, então a troca de seção fica clara ao rolar.
 */
export function SectionRail({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    // antes da primeira seção (na capa), nenhum traço fica ativo
    const top = () => { if (window.scrollY < els[0].offsetTop - window.innerHeight * 0.5) setActive(null); };
    window.addEventListener("scroll", top, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", top); };
  }, [items]);

  return (
    <nav className={x.rail} aria-label={label}>
      <ol>
        {items.map((i, n) => (
          <li key={i.id}>
            <a href={`#${i.id}`} data-active={active === i.id ? "" : undefined} aria-current={active === i.id ? "location" : undefined}>
              <span className={x.railNum}>{String(n + 1).padStart(2, "0")}</span>
              <span className={x.railTick} aria-hidden="true" />
              <span className={x.railLabel}>{i.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
