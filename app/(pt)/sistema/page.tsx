import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { Badge, Button, Caption, Container, DemoBadge, Em, Eyebrow, SectionHeader, StatusDot, TextLink } from "@/components/ui/primitives";
import { BrowserFrame, FlowLine, LogPanel, PhoneFrame, SystemCard } from "@/components/ui/system";
import { Tabs } from "@/components/ui/Tabs";
import { Field } from "@/components/ui/Field";
import s from "./sistema.module.css";

export const metadata: Metadata = { title: "Akiral — Design System", robots: { index: false, follow: false } };

/** Documentação viva do design system (Marco 5). Oculta em produção, salvo SHOW_DESIGN_SYSTEM=1. */
export default function DesignSystem() {
  if (process.env.NODE_ENV === "production" && process.env.SHOW_DESIGN_SYSTEM !== "1") notFound();

  const colors: [string, string, string][] = [
    ["--ak-color-bg", "#F7F7F4", "Fundo"],
    ["--ak-color-surface", "#FFFFFF", "Superfície"],
    ["--ak-color-surface-sunken", "#EFEFEB", "Superfície rebaixada"],
    ["--ak-color-text", "#111418", "Texto · 17,2:1"],
    ["--ak-color-text-2", "#4D545E", "Texto 2 · 7,1:1"],
    ["--ak-color-text-3", "#666D76", "Texto 3 · 4,9:1 (≥14px)"],
    ["--ak-color-border", "#E3E4E0", "Borda"],
    ["--ak-color-border-strong", "#C9CCC6", "Borda forte"],
    ["--ak-color-panel", "#111418", "Painel"],
    ["--ak-color-panel-2", "#1B2026", "Painel 2"],
    ["--ak-color-accent", "#16C47F", "Sinal · 7,2:1 no painel"],
    ["--ak-color-accent-text", "#0B7A4F", "Sinal texto · 5,0:1"],
    ["--ak-color-on-accent", "#062A1B", "Sobre sinal · 6,8:1"],
    ["--ak-color-danger", "#B42318", "Erro"],
  ];
  const type: [string, string, CSSProperties][] = [
    ["display · 52→88", "Akiral", { fontSize: "var(--ak-text-display)", fontWeight: 600, letterSpacing: "var(--ak-tracking-display)", lineHeight: 1 }],
    ["h1 · 40→64", "Projetos", { fontSize: "var(--ak-text-h1)", fontWeight: 600, letterSpacing: "var(--ak-tracking-display)", lineHeight: 1 }],
    ["h2 · 32→44", "Competências", { fontSize: "var(--ak-text-h2)", fontWeight: 600, letterSpacing: "var(--ak-tracking-heading)" }],
    ["h3 · 22→28", "Automação de processos", { fontSize: "var(--ak-text-h3)", fontWeight: 600, letterSpacing: "-0.03em" }],
    ["lead · 18→20", "Projetamos, construímos e mantemos.", { fontSize: "var(--ak-text-lead)" }],
    ["body · 16", "Texto corrido com até 68 caracteres por linha.", {}],
    ["small · 14", "Legendas, rótulos e notas.", { fontSize: "var(--ak-text-small)" }],
    ["mono · 12", "09:41:03 intenção: agendar", { fontFamily: "var(--ak-font-mono)", fontSize: "var(--ak-text-mono)" }],
  ];
  const spaces = [1, 2, 3, 4, 6, 8, 12, 16, 24];
  const log = [
    { time: "09:41:02", text: "mensagem recebida" },
    { time: "09:41:03", text: "intenção: agendar (polimento)" },
    { time: "09:41:22", text: "sáb 10:00 confirmado · e-mail enviado", ok: true },
  ];

  return (
    <div className={s.page}>
      <Container>
        <div className={s.top}>
          <Caption>Akiral · Marco 5 · documentação viva · noindex</Caption>
          <h1 className={s.title}>Design system</h1>
          <p className={s.intro}>Tokens e componentes reais usados no site. A fonte da verdade é o código: <code>app/styles/tokens.css</code> e <code>components/ui/</code>.</p>
        </div>

        {/* ── Cores ── */}
        <section className={s.section}>
          <SectionHeader label="01 — Cor" title={<>Paleta P1 · <Em>Grafite &amp; Sinal</Em></>} description="Componentes usam apenas tokens semânticos. O sinal só aparece quando algo está funcionando." />
          <div className={s.grid}>
            {colors.map(([v, hex, name]) => (
              <div key={v} className={s.swatch}><div style={{ background: `var(${v})` }} /><p><b>{name}</b>{v}<br />{hex}</p></div>
            ))}
          </div>
        </section>

        {/* ── Tipografia ── */}
        <section className={s.section}>
          <SectionHeader label="02 — Tipografia" title={<>Sans, <Em>serifa</Em> e mono</>} description="Escala fluida entre 375 e 1440 px. Substitutas: Geist, Source Serif 4 Italic, Geist Mono." />
          {type.map(([k, sample, style]) => (
            <div key={k} className={s.scaleRow}><Caption>{k}</Caption><span style={style}>{sample}</span></div>
          ))}
        </section>

        {/* ── Espaço, forma, elevação ── */}
        <section className={s.section}>
          <SectionHeader label="03 — Espaço e forma" title="Base de 4 px" />
          {spaces.map((n) => (
            <div key={n} className={s.scaleRow}><Caption>--ak-space-{n}</Caption><div className={s.spaceBar} style={{ width: `var(--ak-space-${n})` }} /></div>
          ))}
          <h3 className={s.h3}>Raios e elevação</h3>
          <div className={s.grid}>
            {["xs", "sm", "md", "lg", "xl"].map((r) => <div key={r} className={s.tile} style={{ borderRadius: `var(--ak-radius-${r})` }}>--ak-radius-{r}</div>)}
            {[1, 2, 3].map((e) => <div key={e} className={s.tile} style={{ borderRadius: "var(--ak-radius-lg)", boxShadow: `var(--ak-shadow-${e})` }}>--ak-shadow-{e}</div>)}
          </div>
        </section>

        {/* ── Movimento ── */}
        <section className={s.section}>
          <SectionHeader label="04 — Movimento" title={<>Movimento <Em>explica,</Em> não decora</>} description="fast 150 ms (hover) · base 250 ms (estados) · slow 500 ms (entrada de cartões) · flow 1 s (dados). Com redução de movimento, tudo vira instantâneo e os fluxos param." />
          <div className={s.motionWrap}><div className={s.motionDemo} /><p className={s.note} style={{ marginTop: 12 }}>Passe o mouse: --ak-dur-slow + --ak-ease-standard</p></div>
        </section>

        {/* ── Componentes ── */}
        <section className={s.section}>
          <SectionHeader label="05 — Componentes" title="Base com estados" />

          <h3 className={s.h3}>Botões</h3>
          <div className={s.row}>
            <Button href="#">Converse conosco</Button>
            <Button variant="secondary" href="#">Ver projetos →</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="accent">▶ Executar demonstração</Button>
            <Button size="sm">Pequeno</Button>
            <Button disabled>Desabilitado</Button>
          </div>
          <div className={`${s.row} ${s.darkBlock}`} style={{ marginTop: 12 }}>
            <Button onDark href="#">Primário no escuro</Button>
            <Button onDark variant="secondary" href="#">Secundário no escuro</Button>
          </div>
          <p className={s.note} style={{ marginTop: 12 }}>Foco: anel de 2 px em sinal escuro (Tab para ver). Primário = grafite; o sinal fica reservado para ações de sistema.</p>

          <h3 className={s.h3}>Link, selos, status</h3>
          <div className={s.row}>
            <TextLink href="#">Ver no ar</TextLink>
            <DemoBadge />
            <Badge>neutro</Badge>
            <Badge tone="accent">ativo</Badge>
            <StatusDot label="sistema ativo" />
            <StatusDot state="idle" label="parado" />
            <StatusDot state="error" label="erro" />
            <Eyebrow>Engenharia digital aplicada</Eyebrow>
          </div>

          <h3 className={s.h3}>Cabeçalho de seção e legenda</h3>
          <SectionHeader label="01 — Projetos" title={<>Projetos em produção, <Em>cada um com sua identidade.</Em></>} description="Capturas reais dos sistemas que construímos." />
          <Caption index={2} title="Garagem com agenda online">agenda online integrada</Caption>

          <h3 className={s.h3}>Cartões de sistema, conexão e execução</h3>
          <div className={s.grid2}>
            <div style={{ display: "grid", gap: 12 }}>
              <SystemCard label="whatsapp" meta="09:41">Oi! Vocês têm horário no sábado?</SystemCard>
              <SystemCard label="agente · interpretação" meta="ativo" tone="dark" state="active">intenção: agendar · serviço: polimento</SystemCard>
              <SystemCard label="agenda · sáb" meta="3 livres" state="dim">08:30 · 10:00 · 14:00</SystemCard>
              <div className={s.row}><FlowLine /> <Caption>inativa</Caption></div>
              <div className={s.row}><FlowLine active label="Fluxo ativo entre sistemas" /> <Caption>ativa</Caption></div>
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              <LogPanel lines={log} />
              <LogPanel lines={log} visible={1} title="execução · revelação progressiva" />
            </div>
          </div>

          <h3 className={s.h3}>Molduras (captura real)</h3>
          <div className={s.devices}>
            <BrowserFrame src="/cases/discaai-exemplo-painel-desktop.jpg" alt="Painel do Discaaí" width={2880} height={1800} note="Dados de exemplo" />
            <PhoneFrame src="/cases/discaai-exemplo-painel-mobile.jpg" alt="Discaaí no celular" width={1000} height={2166} />
          </div>

          <h3 className={s.h3}>Abas (teclado: ← → Home End)</h3>
          <Tabs label="Projetos" items={[
            { id: "discaai", label: "Discaaí", content: <p className={s.note}>Da planilha ao painel de receita.</p> },
            { id: "estudio", label: "Estúdio de detalhamento", content: <p className={s.note}>Galeria filtrável e arquivo do Instagram.</p> },
            { id: "garagem", label: "Garagem com agenda online", content: <p className={s.note}>Agenda online e horário ao vivo.</p> },
          ]} />

          <h3 className={s.h3}>Campos</h3>
          <form className={s.form} action="#">
            <Field label="Nome" placeholder="Seu nome" required autoComplete="name" />
            <Field label="E-mail" type="email" hint="Respondemos em até um dia útil." autoComplete="email" />
            <Field label="Empresa" error="Informe o nome da empresa." defaultValue="" />
            <Field label="Mensagem" multiline placeholder="Conte qual processo você quer resolver." />
            <Field label="Desabilitado" disabled defaultValue="indisponível" />
          </form>
        </section>
      </Container>
    </div>
  );
}
