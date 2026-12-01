"use client";

import { useRef, useState, type FormEvent } from "react";
import { askAki } from "@/app/actions/aki";
import type { Locale } from "@/lib/i18n";
import s from "./aki-help.module.css";

export function AkiHelp({ locale, items, contact }: {
  locale: Locale;
  items: readonly { q: string; a: string }[];
  contact: string;
}) {
  const [open, setOpen] = useState(false);
  const [awake, setAwake] = useState(false);
  const [answer, setAnswer] = useState("");
  const [question, setQuestion] = useState("");
  const [pending, setPending] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const pt = locale === "pt";

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !question.trim()) return;
    setPending(true);
    setAnswer("");
    try {
      const result = await askAki(question, locale);
      if (result.status === "ok") setAnswer(result.answer);
      else if (result.status === "limited") setAnswer(pt ? "Muitas perguntas agora. Tente de novo em alguns minutos." : "Too many requests right now. Please try again in a few minutes.");
      else setAnswer(unavailable);
    } catch {
      setAnswer(unavailable);
    } finally {
      setPending(false);
    }
  }

  const unavailable = pt ? "A conversa está indisponível no momento. Você pode consultar as perguntas abaixo ou falar com a equipe." : "Chat is unavailable right now. You can browse the questions below or contact the team.";

  return (
    <aside className={s.widget} aria-label={pt ? "Ajuda da Akiral" : "Akiral help"} onKeyDown={(event) => {
      if (open && event.key === "Escape") close();
    }}>
      <button
        ref={trigger}
        type="button"
        className={s.trigger}
        data-awake={open || awake ? "" : undefined}
        aria-label={open ? (pt ? "Fechar ajuda da Aki" : "Close Aki’s help") : (pt ? "Acordar a Aki e ver dúvidas" : "Wake Aki and browse questions")}
        aria-expanded={open}
        aria-controls="aki-help"
        onClick={() => setOpen(!open)}
        onFocus={() => setAwake(true)}
        onBlur={() => setAwake(false)}
      >
        {/* A Aki dorme enroladinha na borda inferior da janela: a base do desenho é a linha y=70. */}
        <svg viewBox="0 0 132 70" aria-hidden="true">
          <g className={s.body}>
            <path d="M36 70C36 45 55 30 79 30c24 0 40 16 40 40Z" fill="#e0581c" />
          </g>
          {/* Rabo: volume redondo atrás das costas que desce pela frente do corpo até a ponta branca, sob o queixo. */}
          <g className={s.tail}>
            <path d="M90 34c10-6 28-6 36 4 6 8 4 22-4 28-4 3-10 4-16 4H58c8-4 16-10 22-18 6-8 8-14 10-18Z" fill="#f26a24" />
            <path d="M58 70c5-2 10-5 14-9 3 3 6 6 7 9Z" fill="#fff4e6" />
          </g>
          {/* Pescoço e patinhas: ficam escondidos atrás da cabeça e aparecem quando ela levanta. */}
          <path d="M30 70c1-14 11-24 24-26l10 26Z" fill="#e0581c" />
          <path d="M16 70c0-3 2-5 5-5h5c3 0 5 2 5 5Zm19 0c0-3 2-5 5-5h5c3 0 5 2 5 5Z" fill="#fff4e6" />
          <g className={s.head}>
            <path d="M15 44 13 21c0-3 3-4 5-2l13 13Zm38 0 2-23c0-3-3-4-5-2L37 32Z" fill="#f07229" />
            <path d="m18 38-1-12 9 8Zm32 0 1-12-9 8Z" fill="#8a3a1c" />
            <path d="M12 54c0-14 10-23 22-23s22 9 22 23c0 10-10 16-22 16S12 64 12 54Z" fill="#f07229" />
            <path d="M8 57c2 1 4 0 5-1 4-5 12-6 17-1l4 5 4-5c5-5 13-4 17 1 1 1 3 2 5 1-1 8-10 13-21 13h-10C18 70 9 65 8 57Z" fill="#fff4e6" />
            <path d="M20 50q4 4 8 0m12 0q4 4 8 0" stroke="#3a241d" strokeWidth="2" strokeLinecap="round" fill="none" className={s.sleep} />
            <g className={s.awake}>
              <ellipse cx="24" cy="50" rx="2.8" ry="3.4" fill="#3a241d" />
              <ellipse cx="44" cy="50" rx="2.8" ry="3.4" fill="#3a241d" />
              <circle cx="25" cy="48.8" r=".9" fill="#fff" />
              <circle cx="45" cy="48.8" r=".9" fill="#fff" />
            </g>
            <path d="M31.5 58.5c0-1 1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.3 2-2.5 2-2.5-1-2.5-2Z" fill="#3a241d" />
            <g className={s.alert} strokeWidth="2.4" strokeLinecap="round">
              <path d="M7 29 1 24" />
              <path d="M34 24v-9" />
              <path d="m61 29 6-5" />
            </g>
          </g>
          {/* Área sensível da cabeça: fica fixa para o hover não piscar quando a cabeça levanta. */}
          <circle className={s.hit} cx="34" cy="48" r="26" fill="transparent" onPointerEnter={() => setAwake(true)} onPointerLeave={() => setAwake(false)} />
        </svg>
      </button>
      <section id="aki-help" className={s.panel} aria-labelledby="aki-help-title" data-open={open ? "" : undefined} aria-hidden={!open} inert={!open}>
        <header>
          <h2 id="aki-help-title">{pt ? "Oi, eu sou a Aki" : "Hi, I’m Aki"}</h2>
          <button type="button" onClick={close} aria-label={pt ? "Fechar" : "Close"}>×</button>
        </header>
        <form className={s.chat} onSubmit={submit}>
          <label htmlFor="aki-question">{pt ? "Converse com a Aki · Assistente de IA" : "Chat with Aki · AI assistant"}</label>
          <textarea id="aki-question" rows={2} maxLength={600} required value={question} onChange={(event) => setQuestion(event.target.value)} aria-describedby="aki-chat-note" />
          <small id="aki-chat-note">{pt ? "A pergunta é processada pela OpenAI. Evite enviar dados pessoais." : "OpenAI processes your question. Please avoid sharing personal data."}</small>
          <button type="submit" disabled={pending || !question.trim()}>{pt ? "Enviar pergunta" : "Send question"}</button>
          <div className={s.answer} role="status">{pending ? (pt ? "A Aki está preparando a resposta…" : "Aki is preparing a reply…") : answer}</div>
        </form>
        <h3>{pt ? "Perguntas frequentes" : "Frequently asked questions"}</h3>
        {items.map(({ q, a }) => <details key={q} name="aki-questions"><summary>{q}</summary><p>{a}</p></details>)}
        <a href={contact}>{pt ? "Falar com a equipe: contato@akiral.com" : "Email the team: contato@akiral.com"}</a>
      </section>
    </aside>
  );
}
