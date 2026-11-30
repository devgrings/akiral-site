"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { fontCatalog, fontRoles, fontValue, googleFontsHref, type FontRole } from "@/content/font-lab";
import s from "./FontLab.module.css";

const roleKeys = Object.keys(fontRoles) as FontRole[];
const defaults: Record<FontRole, string> = { display: "Geist", heading: "Geist", sans: "Geist", ui: "Geist", mono: "Geist Mono" };
type Names = Record<FontRole, string>;

function loadNames(): Names {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem("ak-font-lab-names") || "{}") }; } catch { return { ...defaults }; }
}

function roleOf(el: Element | null): FontRole | null {
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    const m = getComputedStyle(n).fontFamily.match(/akr-(display|heading|body|ui|mono)/);
    if (m) return (m[1] === "body" ? "sans" : m[1]) as FontRole;
  }
  return "sans";
}

/**
 * Laboratório de fontes (P19). Só aparece para quem abriu o site com ?fontes.
 * Clique em "Selecionar texto", clique num texto do site, escolha a fonte e, no fim, "Salvar".
 */
export default function FontLab() {
  const [names, setNames] = useState<Names>(defaults);
  const [role, setRole] = useState<FontRole>("display");
  const [picking, setPicking] = useState(false);
  const [open, setOpen] = useState(true);
  const [filter, setFilter] = useState<"all" | "sans" | "serif" | "mono">("all");
  const [status, setStatus] = useState("");
  const hl = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const apply = useCallback((next: Names) => {
    const root = document.documentElement;
    const values: Partial<Record<FontRole, string>> = {};
    for (const r of roleKeys) {
      if (next[r] === defaults[r]) root.style.removeProperty(`--ak-font-${r}`);
      else { values[r] = fontValue(r, next[r]); root.style.setProperty(`--ak-font-${r}`, values[r]!); }
    }
    try {
      localStorage.setItem("ak-font-lab-names", JSON.stringify(next));
      localStorage.setItem("ak-font-lab-roles", JSON.stringify(values));
    } catch {}
  }, []);

  // carrega as fontes do catálogo (só para quem usa o laboratório) e aplica a última escolha
  useEffect(() => {
    for (const [name, , axis] of fontCatalog) {
      if (axis === "local" || document.querySelector(`link[data-ak-font="${name}"]`)) continue;
      const l = document.createElement("link");
      l.rel = "stylesheet"; l.href = googleFontsHref(name, axis); l.dataset.akFont = name;
      document.head.appendChild(l);
    }
    const saved = loadNames();
    setNames(saved);
    apply(saved);
  }, [apply]);

  // modo seleção: destaca o texto sob o cursor e captura o clique
  useEffect(() => {
    if (!picking) { if (hl.current) hl.current.style.display = "none"; return; }
    const inPanel = (t: EventTarget | null) => t instanceof Node && !!panel.current?.contains(t);
    const over = (e: MouseEvent) => {
      const t = e.target as Element;
      if (!hl.current || inPanel(t)) return;
      const r = t.getBoundingClientRect();
      Object.assign(hl.current.style, { display: "block", left: `${r.left - 4}px`, top: `${r.top - 4}px`, width: `${r.width + 8}px`, height: `${r.height + 8}px` });
      hl.current.dataset.label = fontRoles[roleOf(t) ?? "sans"];
    };
    const click = (e: MouseEvent) => {
      if (inPanel(e.target)) return;
      e.preventDefault(); e.stopPropagation();
      setRole(roleOf(e.target as Element) ?? "sans");
      setPicking(false);
      setOpen(true);
    };
    document.addEventListener("mouseover", over, true);
    document.addEventListener("click", click, true);
    return () => { document.removeEventListener("mouseover", over, true); document.removeEventListener("click", click, true); };
  }, [picking]);

  const choose = (name: string) => {
    const next = { ...names, [role]: name };
    setNames(next); apply(next); setStatus("");
  };
  const reset = () => { setNames(defaults); apply(defaults); setStatus("Voltou para as fontes atuais do site."); };
  const leave = () => {
    for (const r of roleKeys) document.documentElement.style.removeProperty(`--ak-font-${r}`);
    try { ["ak-font-lab", "ak-font-lab-names", "ak-font-lab-roles"].forEach((k) => localStorage.removeItem(k)); } catch {}
    location.href = location.pathname;
  };
  const save = async () => {
    setStatus("Salvando…");
    try {
      const res = await fetch("/api/font-lab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ names, theme: document.documentElement.dataset.theme, path: location.pathname, width: innerWidth }),
      });
      setStatus(res.ok ? "Salvo. Avise o Claude que eu confiro e deixo fixo." : "Não consegui salvar. Tente de novo.");
    } catch { setStatus("Sem conexão. Tente de novo."); }
  };

  const list = useMemo(() => fontCatalog.filter(([, c]) => filter === "all" || c === filter), [filter]);

  return (
    <>
      <div ref={hl} className={s.highlight} aria-hidden="true" />
      <div ref={panel} className={s.panel} data-open={open} role="dialog" aria-label="Laboratório de fontes">
        <div className={s.head}>
          <button type="button" className={s.title} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
            <span className={s.aa}>Aa</span> Laboratório de fontes
          </button>
          <button type="button" className={s.iconBtn} onClick={leave} title="Fechar o laboratório">Sair</button>
        </div>

        {open && (
          <div className={s.body}>
            <button type="button" className={`${s.pick} ${picking ? s.pickOn : ""}`} onClick={() => setPicking((v) => !v)}>
              {picking ? "Clique num texto do site…" : "Selecionar texto no site"}
            </button>

            <div className={s.roles} role="radiogroup" aria-label="Tipo de texto">
              {roleKeys.map((r) => (
                <button key={r} type="button" role="radio" aria-checked={r === role} className={s.role} onClick={() => setRole(r)}>
                  {fontRoles[r]}
                  <small style={{ fontFamily: `"${names[r]}"` }}>{names[r]}</small>
                </button>
              ))}
            </div>

            <div className={s.filters}>
              {(["all", "sans", "serif", "mono"] as const).map((f) => (
                <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f === "all" ? "Todas" : f}</button>
              ))}
            </div>

            <ul className={s.fonts}>
              {list.map(([name]) => (
                <li key={name}>
                  <button type="button" aria-pressed={names[role] === name} onClick={() => choose(name)} style={{ fontFamily: `"${name}", system-ui` }}>
                    <span>{name}</span>
                    <em>Transformamos trabalho manual</em>
                  </button>
                </li>
              ))}
            </ul>

            <div className={s.foot}>
              <button type="button" className={s.ghost} onClick={reset}>Restaurar</button>
              <button type="button" className={s.save} onClick={save}>Salvar escolha</button>
            </div>
            {status && <p className={s.status} role="status">{status}</p>}
          </div>
        )}
      </div>
    </>
  );
}
