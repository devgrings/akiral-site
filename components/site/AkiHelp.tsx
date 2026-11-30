"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import s from "./aki-help.module.css";

export function AkiHelp({ locale, items, contact }: {
  locale: Locale;
  items: readonly { q: string; a: string }[];
  contact: string;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const pt = locale === "pt";

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <aside className={s.widget} aria-label={pt ? "Ajuda da Akiral" : "Akiral help"} onKeyDown={(event) => {
      if (open && event.key === "Escape") close();
    }}>
      <button
        ref={trigger}
        type="button"
        className={s.trigger}
        aria-label={open ? (pt ? "Fechar ajuda da Aki" : "Close Aki’s help") : (pt ? "Acordar a Aki e ver dúvidas" : "Wake Aki and browse questions")}
        aria-expanded={open}
        aria-controls="aki-help"
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 104 70" aria-hidden="true">
          <ellipse cx="54" cy="60" rx="44" ry="5" fill="#171214" opacity=".16" />
          <path d="M29 49C29 31 48 27 61 32c13 3 22 12 21 23H27Z" fill="#df5318" />
          <path d="M74 35c15-8 25 0 24 11-1 15-25 18-49 14-7-1-11-4-15-8 20 4 29-7 40-17Z" fill="#f26522" />
          <path d="M35 52c8 2 13 0 19-2 1 5 6 8 10 11-13 0-24-2-29-9Z" fill="#fff0d9" />
          <g className={s.head}>
            <path d="m15 42 2-19 13 12 11-2 10-13 4 22c2 10-7 17-19 17-12 0-23-5-26-12Z" fill="#f27630" />
            <path d="m19 28 8 9-8 2Zm31-2 2 13-9-4Z" fill="#72341b" />
            <path d="M11 46c11 0 18 1 23 7 7-6 14-7 21-8-1 8-8 13-19 14-11 0-20-4-25-13Z" fill="#fff0d9" />
            <path d="M24 46q3 3 7 0m9 0q3 3 6 0" stroke="#38231d" strokeWidth="1.8" strokeLinecap="round" fill="none" className={s.sleep} />
            <g fill="#38231d" className={s.awake}><ellipse cx="28" cy="45" rx="2" ry="2.5" /><ellipse cx="43" cy="45" rx="2" ry="2.5" /></g>
            <ellipse cx="35" cy="53" rx="2.5" ry="1.6" fill="#38231d" />
          </g>
        </svg>
        <span>{pt ? "Pergunte à Aki" : "Ask Aki"}</span>
      </button>
      <section id="aki-help" className={s.panel} aria-labelledby="aki-help-title" hidden={!open}>
        <header>
          <h2 id="aki-help-title">{pt ? "Oi, eu sou a Aki" : "Hi, I’m Aki"}</h2>
          <button type="button" onClick={close} aria-label={pt ? "Fechar" : "Close"}>×</button>
        </header>
        <p>{pt ? "Escolha uma pergunta sobre a Akiral." : "Pick a question about Akiral."}</p>
        {items.map(({ q, a }) => <details key={q} name="aki-questions"><summary>{q}</summary><p>{a}</p></details>)}
        <a href={contact}>{pt ? "Falar com a equipe no WhatsApp" : "Talk to the team on WhatsApp"}</a>
      </section>
    </aside>
  );
}
