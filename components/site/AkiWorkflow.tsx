"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import s from "./aki-workflow.module.css";

const copy = {
  pt: {
    title: "Acompanhe a Aki em uma automação",
    intro: "Simulação com dados de exemplo. Veja como um pedido de agendamento passa da mensagem ao registro.",
    stages: [
      ["Receber", "Aki acompanha a entrada", "Uma mensagem chega pelo canal de atendimento. A integração registra a solicitação e encaminha os dados para o fluxo.", "Mensagem recebida · Pedido de agendamento"],
      ["Validar", "Aki confere a decisão", "O fluxo verifica se o pedido tem os dados necessários e consulta a agenda. Se faltar algo, solicita a informação antes de avançar.", "Disponibilidade confirmada · Terça, 14h"],
      ["Executar", "Aki acompanha a entrega", "Com o horário disponível, a automação registra o agendamento, confirma com o contato e salva o resultado para acompanhamento.", "Agendamento registrado · Confirmação enviada"],
    ],
    steps: "Etapas da automação",
  },
  en: {
    title: "Follow Aki through an automation",
    intro: "Simulation with sample data. Follow an appointment request from the first message to the final record.",
    stages: [
      ["Receive", "Aki watches the request come in", "A message arrives through the support channel. The integration logs the request and passes its details to the workflow.", "Message received · Appointment request"],
      ["Validate", "Aki checks the decision", "The workflow checks the required details and looks up availability. If anything is missing, it requests that information before proceeding.", "Availability confirmed · Tuesday, 2 PM"],
      ["Execute", "Aki follows the outcome", "Once a slot is available, the automation books it, sends a confirmation, and logs the outcome for follow-up.", "Appointment booked · Confirmation sent"],
    ],
    steps: "Automation stages",
  },
};

const chapterStarts = [0, 2.5, 5];

export function AkiWorkflow({ locale, src, poster }: { locale: Locale; src: string; poster: string }) {
  const t = copy[locale];
  const [active, setActive] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const chapter = useRef(0);
  const [ , title, description, result] = t.stages[active];

  function select(index: number) {
    setActive(index);
    chapter.current = index;
    const player = video.current;
    if (!player || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    player.currentTime = chapterStarts[index];
    void player.play().catch(() => {});
  }

  return (
    <section id="aki-em-acao" className={s.section} aria-labelledby="aki-title">
      <h2 id="aki-title">{t.title}</h2>
      <p className={s.intro}>{t.intro}</p>
      <div className={s.experience}>
        <div className={s.controls} role="group" aria-label={t.steps}>
          {t.stages.map(([label], index) => (
            <button key={label} type="button" aria-pressed={active === index} onClick={() => select(index)}>
              {label}
            </button>
          ))}
        </div>
        <div className={s.scene}>
          <video
            ref={video}
            src={src}
            poster={poster}
            preload="none"
            muted
            playsInline
            aria-hidden="true"
            onTimeUpdate={({ currentTarget }) => {
              const end = chapterStarts[chapter.current + 1];
              if (end !== undefined && currentTarget.currentTime >= end) currentTarget.pause();
            }}
          />
          <div className={s.detail} aria-live="polite">
            <h3>{title}</h3>
            <p>{description}</p>
            <p className={s.result}>{result}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
