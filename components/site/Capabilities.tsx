import type { CSSProperties } from "react";
import type { Dictionary } from "@/content/dictionary";
import x from "./startup.module.css";

type Cap = Dictionary["capabilities"];

/** Automação: dados passando de um sistema para o outro, cada nó acende quando o pacote chega. */
function FlowVisual({ nodes }: { nodes: string[] }) {
  const xs = nodes.map((_, i) => 70 + i * 140);
  return (
    <svg className={x.flowSvg} viewBox="0 0 560 150" aria-hidden="true">
      <defs>
        <linearGradient id="akWire" x1="0" x2="1"><stop offset="0" stopColor="#f26522" stopOpacity="0" /><stop offset=".5" stopColor="#ff7a1a" /><stop offset="1" stopColor="#f26522" stopOpacity="0" /></linearGradient>
        <radialGradient id="akPacket"><stop offset="0" stopColor="#ffd2a8" /><stop offset=".4" stopColor="#ff7a1a" /><stop offset="1" stopColor="#ff7a1a" stopOpacity="0" /></radialGradient>
      </defs>
      <path className={x.flowWire} d="M70 75 H490" />
      <path className={x.flowWireLive} d="M70 75 H490" stroke="url(#akWire)" />
      {[0, 1.4, 2.8].map((b) => (
        <circle key={b} r="9" fill="url(#akPacket)">
          <animateMotion dur="4.2s" begin={`${b}s`} repeatCount="indefinite" path="M70 75 H490" keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
        </circle>
      ))}
      {nodes.map((n, i) => (
        <g key={n} className={x.flowNode} style={{ "--i": i } as CSSProperties} transform={`translate(${xs[i]} 75)`}>
          <rect x="-56" y="-24" width="112" height="48" rx="12" />
          <circle className={x.flowDot} cx="-38" cy="0" r="4" />
          <text x="-26" y="5">{n}</text>
        </g>
      ))}
    </svg>
  );
}

/** Site: a página se monta bloco a bloco e o cursor clica em "Agendar". */
function SiteVisual({ book }: { book: string }) {
  return (
    <div className={x.siteViz} aria-hidden="true">
      <div className={x.siteBar}><i /><i /><i /><span /></div>
      <div className={x.siteBody}>
        <span className={x.sk} style={{ "--i": 0, width: "38%" } as CSSProperties} />
        <span className={`${x.sk} ${x.skTitle}`} style={{ "--i": 1, width: "82%" } as CSSProperties} />
        <span className={`${x.sk} ${x.skTitle}`} style={{ "--i": 2, width: "64%" } as CSSProperties} />
        <div className={x.skRow}>
          <span className={x.skImg} style={{ "--i": 3 } as CSSProperties} />
          <span className={x.skImg} style={{ "--i": 4 } as CSSProperties} />
          <span className={x.skImg} style={{ "--i": 5 } as CSSProperties} />
        </div>
        <span className={x.skBtn}>{book}<b>✓</b></span>
      </div>
      <svg className={x.cursor} viewBox="0 0 20 20"><path d="M3 2 17 9l-6 2-2 6Z" fill="#fff" stroke="#0a0b0d" strokeWidth="1.4" strokeLinejoin="round" /></svg>
    </div>
  );
}

/** Software: barras crescendo e a linha do painel se desenhando. */
function ChartVisual({ chart, today }: { chart: string; today: string }) {
  const bars = [38, 52, 44, 66, 58, 78, 92];
  return (
    <div className={x.chartViz} aria-hidden="true">
      <div className={x.chartHead}><span>{chart}</span><span className={x.chartLive}><i />{today}</span></div>
      <div className={x.chartBars}>
        {bars.map((h, i) => <span key={i} style={{ "--h": `${h}%`, "--i": i } as CSSProperties} />)}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path className={x.chartLine} d="M0 70 L16 55 L33 62 L50 40 L66 46 L83 25 L100 10" /></svg>
      </div>
    </div>
  );
}

/** Manutenção: o painel de status, com as marquinhas acendendo em verde. */
function StatusVisual({ status, checks }: { status: string; checks: string[] }) {
  return (
    <div className={x.statusViz} aria-hidden="true">
      <div className={x.statusHead}><span className={x.statusDot} />{status}</div>
      {checks.map((c, r) => (
        <div key={c} className={x.statusRow}>
          <span>{c}</span>
          <span className={x.ticks}>{Array.from({ length: 30 }, (_, i) => <i key={i} style={{ "--i": i, "--r": r } as CSSProperties} />)}</span>
        </div>
      ))}
    </div>
  );
}

/** "O que fazemos": bento com quatro frentes, cada uma com sua animação (sem repetir capturas dos projetos). */
export function Capabilities({ cap }: { cap: Cap }) {
  const v = cap.visual;
  const visuals = [
    <FlowVisual key="f" nodes={v.nodes} />,
    <SiteVisual key="s" book={v.book} />,
    <ChartVisual key="c" chart={v.chart} today={v.today} />,
    <StatusVisual key="m" status={v.status} checks={v.checks} />,
  ];
  return (
    <ul className={x.capGrid}>
      {cap.items.map((c, i) => (
        <li key={c.title} className={x.capCard} data-reveal style={{ "--d": i } as CSSProperties}>
          <div className={x.capViz}>{visuals[i]}</div>
          <div className={x.capInfo}>
            <span className={x.eyebrow}><b>{String(i + 1).padStart(2, "0")}</b>{c.kicker}</span>
            <h3 className={x.capH}>{c.title}</h3>
            <p className={x.capP}>{c.text}</p>
            <ul className={x.capTags}>{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
