"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SectionHeader } from "@/components/ui/primitives";
import type { Locale } from "@/lib/i18n";
import s from "./aki-workflow.module.css";

type Part = string | { mark: string };

const copy = {
  pt: {
    title: "Do WhatsApp à agenda, sem ninguém digitar nada",
    intro: "Simulação com dados de exemplo: um cliente pede horário numa estética automotiva às 21h40, com a loja fechada. Role a página para acompanhar a Aki.",
    stepsLabel: "Etapas da automação",
    steps: [
      ["O cliente pede um horário", "A mensagem chega pelo WhatsApp fora do expediente. Ninguém da equipe precisa estar online."],
      ["A automação entende o pedido", "Serviço, dia e período saem do próprio texto. Se faltasse alguma informação, ela perguntaria antes de seguir."],
      ["Consulta a agenda", "Terça às 13h já está ocupada. O próximo horário livre à tarde é às 14h."],
      ["Reserva o horário", "O agendamento entra direto na agenda da equipe, sem ninguém copiar e colar."],
      ["Confirma com o cliente", "O cliente recebe a confirmação na hora e o lembrete da véspera já fica programado."],
    ],
    contact: "Carlos",
    channel: "via WhatsApp",
    message: ["Oi! Tem horário pra ", { mark: "lavagem completa" }, " na ", { mark: "terça" }, " ", { mark: "à tarde" }, "?"] as Part[],
    understood: "Entendido",
    chips: ["Lavagem completa", "Terça", "Tarde"],
    reply: "Oi, Carlos! Reservei terça às 14h para a lavagem completa. Te lembro na segunda à noite.",
    reminder: "Lembrete programado · seg, 18h",
    agenda: "Agenda",
    week: "Esta semana",
    days: ["Seg", "Ter", "Qua"],
    hours: ["13h", "14h", "15h", "16h"],
    busy: { "0-0": "Polimento", "0-1": "Higienização", "2-0": "Lavagem", "3-1": "Vitrificação", "1-2": "Lavagem" } as Record<string, string>,
    free: "Livre",
    booked: "Carlos · Lavagem",
    saved: "Salvo na agenda · 21h40",
    say: ["Chegou pedido!", "Lavagem, terça, tarde", "13h ocupado… 14h livre!", "Reservado!", "Prontinho!"],
    compare: {
      title: "O mesmo pedido, antes e depois",
      before: {
        label: "Feito à mão",
        time: "≈ 12",
        unit: "min da equipe",
        reply: "Cliente recebe resposta: amanhã, 9h",
        items: ["Ler a mensagem na manhã seguinte", "Abrir a planilha da agenda", "Procurar um horário livre", "Responder o cliente", "Anotar na planilha", "Lembrar de avisar na véspera"],
      },
      after: {
        label: "Com a automação",
        time: "0",
        unit: "min da equipe",
        reply: "Cliente recebe resposta: 21h40, na hora",
        items: ["Pedido entendido", "Horário reservado", "Cliente confirmado", "Lembrete programado"],
      },
      note: "Tempos ilustrativos, com dados de exemplo.",
    },
  },
  en: {
    title: "From WhatsApp to the calendar, with nobody typing a thing",
    intro: "Simulation with sample data: a customer asks for a car detailing slot at 9:40 PM, after closing time. Scroll to follow Aki.",
    stepsLabel: "Automation stages",
    steps: [
      ["The customer asks for a slot", "The message arrives on WhatsApp after hours. Nobody on the team needs to be online."],
      ["The automation reads the request", "Service, day and time of day come straight from the text. If anything were missing, it would ask before moving on."],
      ["It checks the calendar", "Tuesday at 1 PM is already taken. The next free afternoon slot is 2 PM."],
      ["It books the slot", "The appointment goes straight into the team's calendar, with no copy and paste."],
      ["It confirms with the customer", "The customer gets the confirmation right away, and the day-before reminder is already scheduled."],
    ],
    contact: "Carlos",
    channel: "via WhatsApp",
    message: ["Hi! Any slot for a ", { mark: "full wash" }, " on ", { mark: "Tuesday" }, " ", { mark: "afternoon" }, "?"] as Part[],
    understood: "Understood",
    chips: ["Full wash", "Tuesday", "Afternoon"],
    reply: "Hi Carlos! You're booked for Tuesday at 2 PM, full wash. I'll remind you Monday evening.",
    reminder: "Reminder set · Mon, 6 PM",
    agenda: "Calendar",
    week: "This week",
    days: ["Mon", "Tue", "Wed"],
    hours: ["1 PM", "2 PM", "3 PM", "4 PM"],
    busy: { "0-0": "Polish", "0-1": "Interior", "2-0": "Wash", "3-1": "Coating", "1-2": "Wash" } as Record<string, string>,
    free: "Free",
    booked: "Carlos · Wash",
    saved: "Saved to calendar · 9:40 PM",
    say: ["New request!", "Wash, Tuesday, afternoon", "1 PM taken… 2 PM free!", "Booked!", "All done!"],
    compare: {
      title: "The same request, before and after",
      before: {
        label: "By hand",
        time: "≈ 12",
        unit: "team minutes",
        reply: "Customer gets a reply: tomorrow, 9 AM",
        items: ["Read the message the next morning", "Open the calendar spreadsheet", "Look for a free slot", "Reply to the customer", "Log it in the spreadsheet", "Remember the day-before reminder"],
      },
      after: {
        label: "With the automation",
        time: "0",
        unit: "team minutes",
        reply: "Customer gets a reply: 9:40 PM, right away",
        items: ["Request understood", "Slot booked", "Customer confirmed", "Reminder scheduled"],
      },
      note: "Illustrative times, with sample data.",
    },
  },
};

const STEPS = 5;
/** Altura do cabeçalho fixo (4rem, que cresce em telas largas): o palco gruda logo abaixo dele. */
const headerHeight = () => 4 * parseFloat(getComputedStyle(document.documentElement).fontSize);
/** Célula da terça às 14h, onde o agendamento entra. */
const TARGET = "1-1";
/** Posição horizontal da Aki no palco em cada etapa (-1 = antes de a mensagem chegar). */
const akiX = [22, 22, 22, 70, 70, 22];

export function AkiWorkflow({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(-1);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top > vh * 0.45) return setStep(-1);
      const header = headerHeight();
      const span = Math.max(1, rect.height - (vh - header));
      const progress = (header - rect.top) / span;
      setStep(Math.min(STEPS - 1, Math.max(0, Math.floor(progress * STEPS))));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  /** Leva a rolagem até o meio da etapa escolhida. */
  function go(index: number) {
    const el = track.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const header = headerHeight();
    const span = rect.height - (window.innerHeight - header);
    const top = window.scrollY + rect.top - header + span * ((index + 0.5) / STEPS);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }

  const x = akiX[step + 1];
  const focus = step === 2 || step === 3 ? "agenda" : "chat";

  return (
    <section id="aki-em-acao" className={s.section} aria-labelledby="aki-title">
      <SectionHeader id="aki-title" title={t.title} description={t.intro} />

      <div ref={track} className={s.track}>
        <div className={s.pin}>
          <ol className={s.steps} aria-label={t.stepsLabel}>
            {t.steps.map(([title, text], index) => (
              <li key={title} data-active={index === Math.max(step, 0) ? "" : undefined} data-done={index < step ? "" : undefined}>
                <button type="button" onClick={() => go(index)} aria-current={index === Math.max(step, 0) ? "step" : undefined}>
                  <span className={s.num}>{String(index + 1).padStart(2, "0")}</span>
                  {title}
                </button>
                <div className={s.stepBody}><p>{text}</p></div>
              </li>
            ))}
          </ol>

          <div className={s.stage} data-focus={focus} aria-hidden="true">
            <div className={`${s.card} ${s.chat}`}>
              <div className={s.cardHead}>
                <span className={s.avatar}>C</span>
                <span className={s.who}><b>{t.contact}</b><small>{t.channel}</small></span>
              </div>
              <div className={s.thread}>
                {step < 0 ? (
                  <div className={`${s.bubble} ${s.in} ${s.typing}`}><i /><i /><i /></div>
                ) : (
                  <div className={`${s.bubble} ${s.in} ${s.pop}`} data-read={step >= 1 ? "" : undefined}>
                    {t.message.map((part, i) => (typeof part === "string" ? part : <mark key={i}>{part.mark}</mark>))}
                    <span className={s.time}>21:40</span>
                  </div>
                )}
                {step >= 1 && (
                  <div className={`${s.read} ${s.pop}`}>
                    <span>{t.understood}</span>
                    <div className={s.chips}>{t.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>
                  </div>
                )}
                {step >= 4 && (
                  <>
                    <div className={`${s.bubble} ${s.out} ${s.pop}`}>{t.reply}<span className={s.time}>21:40 ✓✓</span></div>
                    <div className={`${s.system} ${s.pop}`}>{t.reminder}</div>
                  </>
                )}
              </div>
            </div>

            <div className={`${s.card} ${s.agenda}`}>
              <div className={s.cardHead}>
                <span className={s.calIcon} />
                <span className={s.who}><b>{t.agenda}</b><small>{t.week}</small></span>
              </div>
              <div className={s.grid}>
                <span />
                {t.days.map((day, c) => <span key={day} className={s.day} data-hot={c === 1 && step >= 2 ? "" : undefined}>{day}</span>)}
                {t.hours.map((hour, r) => (
                  <Row key={hour} hour={hour}>
                    {t.days.map((day, c) => {
                      const key = `${r}-${c}`;
                      const busy = t.busy[key];
                      if (key === TARGET) {
                        const state = step >= 3 ? "booked" : step === 2 ? "checking" : "free";
                        return (
                          <span key={day} className={s.cell} data-state={state} data-col={step >= 2 && c === 1 ? "" : undefined}>
                            {state === "booked" ? <b className={s.pop}>{t.booked}</b> : state === "checking" ? t.free : ""}
                          </span>
                        );
                      }
                      return (
                        <span key={day} className={s.cell} data-state={busy ? "busy" : "free"} data-col={step >= 2 && c === 1 ? "" : undefined}>
                          {busy}
                        </span>
                      );
                    })}
                  </Row>
                ))}
              </div>
              <div className={s.saved} data-on={step >= 3 ? "" : undefined}>✓ {t.saved}</div>
            </div>

            <div className={s.aki} style={{ "--x": `${x}%` } as CSSProperties} data-side={x > 50 ? "left" : "right"}>
              <AkiPeek happy={step === 4} />
              {step >= 0 && <span key={step} className={s.say}>{t.say[step]}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className={s.compare}>
        <h3>{t.compare.title}</h3>
        <div className={s.columns}>
          {(["before", "after"] as const).map((side) => {
            const c = t.compare[side];
            return (
              <article key={side} className={s[side]}>
                <p className={s.kicker}>{c.label}</p>
                <p className={s.big}>{c.time}<small>{c.unit}</small></p>
                <p className={s.replyAt}>{c.reply}</p>
                <ol>{c.items.map((item) => <li key={item}>{item}</li>)}</ol>
              </article>
            );
          })}
        </div>
        <p className={s.note}>{t.compare.note}</p>
      </div>
    </section>
  );
}

function Row({ hour, children }: { hour: string; children: ReactNode }) {
  return (
    <>
      <span className={s.hour}>{hour}</span>
      {children}
    </>
  );
}

/** A Aki espiando pela borda do palco: mesma cabeça da Aki do canto, com as patinhas apoiadas. */
function AkiPeek({ happy }: { happy: boolean }) {
  return (
    <svg viewBox="6 14 56 57" className={s.akiSvg}>
      <g className={s.akiHead}>
        <path d="M15 44 13 21c0-3 3-4 5-2l13 13Zm38 0 2-23c0-3-3-4-5-2L37 32Z" fill="#f07229" />
        <path d="m18 38-1-12 9 8Zm32 0 1-12-9 8Z" fill="#8a3a1c" />
        <path d="M12 54c0-14 10-23 22-23s22 9 22 23c0 10-10 16-22 16S12 64 12 54Z" fill="#f07229" />
        <path d="M8 57c2 1 4 0 5-1 4-5 12-6 17-1l4 5 4-5c5-5 13-4 17 1 1 1 3 2 5 1-1 8-10 13-21 13h-10C18 70 9 65 8 57Z" fill="#fff4e6" />
        {happy ? (
          <path d="M20 51q4-5 8 0m12 0q4-5 8 0" stroke="#3a241d" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        ) : (
          <g className={s.eyes}>
            <ellipse cx="24" cy="50" rx="2.8" ry="3.4" fill="#3a241d" />
            <ellipse cx="44" cy="50" rx="2.8" ry="3.4" fill="#3a241d" />
            <circle cx="25" cy="48.8" r=".9" fill="#fff" />
            <circle cx="45" cy="48.8" r=".9" fill="#fff" />
          </g>
        )}
        <path d="M31.5 58.5c0-1 1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.3 2-2.5 2-2.5-1-2.5-2Z" fill="#3a241d" />
      </g>
      <path d="M14 71c0-3 2-5 5-5h6c3 0 5 2 5 5Zm24 0c0-3 2-5 5-5h6c3 0 5 2 5 5Z" fill="#fff4e6" stroke="#e0581c" strokeWidth=".8" />
    </svg>
  );
}
