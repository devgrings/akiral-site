import type { CSSProperties } from "react";
import s from "./hero-scene.module.css";

export type HeroSceneLabels = {
  aria: string;
  file: string;
  queue: string;
  hello: string;
  reply: string;
  booked: string;
  missed: string;
  declined: string;
  week: string;
  chips: [string, string, string];
  approved: string;
};

const v = (o: Record<string, string | number>) => o as CSSProperties;

/**
 * Capa animada (P24): a raposa da Akiral testa o Discaaí e as automações e aprova.
 * Animação em SVG + CSS, em loop, como um vídeo curto; começa ao carregar a página e
 * não depende da rolagem. Com "reduzir movimento", mostra a cena final parada.
 */
export function HeroScene({ labels: t }: { labels: HeroSceneLabels }) {
  const rows = [0, 1, 2, 3];
  const bars = [0.35, 0.55, 0.45, 0.7, 0.6, 0.85, 1];
  return (
    <div className={s.stage}>
      <svg className={s.svg} viewBox="0 0 640 500" role="img" aria-label={t.aria}>
        <defs>
          <linearGradient id="ak-bar" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#FF7A1A" />
            <stop offset="1" stopColor="#C94E14" />
          </linearGradient>
        </defs>

        {/* janela do Discaaí */}
        <g className={s.window}>
          <rect x="170" y="36" width="450" height="330" rx="18" fill="#111214" stroke="#262c33" />
          <circle cx="192" cy="55" r="4" fill="#2e353d" />
          <circle cx="206" cy="55" r="4" fill="#2e353d" />
          <circle cx="220" cy="55" r="4" fill="#2e353d" />
          <text x="240" y="60" className={s.title}>Discaa<tspan fill="#FF7A1A">í</tspan></text>
          <line x1="170" x2="620" y1="74" y2="74" stroke="#1f242a" />

          {/* fila de ligações */}
          <text x="188" y="96" className={s.label}>{t.queue}</text>
          {rows.map((i) => (
            <g key={i} className={s.row} style={v({ "--i": i })}>
              <rect x="186" y={106 + i * 34} width="160" height="26" rx="8" fill="#1a1d21" className={i === 0 ? s.rowFirst : undefined} />
              <rect x="196" y={113 + i * 34} width={[78, 92, 64, 84][i]} height="6" rx="3" fill="#3a3d42" />
              <rect x="196" y={123 + i * 34} width="40" height="4" rx="2" fill="#2a2d32" />
              <circle cx="332" cy={119 + i * 34} r="4" fill={i === 0 ? "#FF7A1A" : "#2e353d"} />
            </g>
          ))}
          <g className={s.rowCheck}>
            <circle cx="332" cy="119" r="9" fill="#22a06b" />
            <path d="M327.5 119 l3 3 l5.5 -6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* contato */}
          <rect x="360" y="86" width="246" height="186" rx="12" fill="#16181c" />
          <circle cx="384" cy="112" r="12" fill="#2a2d32" />
          <rect x="404" y="104" width="110" height="8" rx="4" fill="#f2f2f2" opacity="0.85" />
          <rect x="404" y="118" width="78" height="6" rx="3" fill="#8a9099" />
          <circle className={s.waRing} cx="580" cy="112" r="13" fill="none" stroke="#25D366" strokeWidth="2" />
          <g className={s.waBtn}>
            <circle cx="580" cy="112" r="13" fill="#25D366" />
            <path d="M574.5 117.5 l1.2 -3.6 a6.4 6.4 0 1 1 2.6 2.4 Z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
          </g>
          <g className={s.bubbleOut}>
            <rect x="466" y="138" width="126" height="26" rx="11" fill="#1f6f4a" />
            <text x="529" y="155" textAnchor="middle" className={s.bubbleText}>{t.hello}</text>
          </g>
          <g className={s.bubbleIn}>
            <rect x="372" y="172" width="168" height="26" rx="11" fill="#2a2d32" />
            <text x="456" y="189" textAnchor="middle" className={s.bubbleText}>{t.reply}</text>
          </g>
          <g className={s.btnBooked}>
            <rect x="372" y="222" width="72" height="34" rx="9" fill="#1f8a5c" />
            <text x="408" y="243" textAnchor="middle" className={s.btnText}>{t.booked}</text>
          </g>
          <rect x="452" y="222" width="72" height="34" rx="9" fill="#8a5a14" opacity="0.55" />
          <text x="488" y="243" textAnchor="middle" className={s.btnText} opacity="0.7">{t.missed}</text>
          <rect x="532" y="222" width="64" height="34" rx="9" fill="#8a2532" opacity="0.55" />
          <text x="564" y="243" textAnchor="middle" className={s.btnText} opacity="0.7">{t.declined}</text>

          {/* semana */}
          <text x="264" y="300" className={s.label}>{t.week}</text>
          {bars.map((h, i) => (
            <rect key={i} className={s.bar} style={v({ "--i": i })} x={392 + i * 30} y={352 - 54 * h} width="18" height={54 * h} rx="4" fill="url(#ak-bar)" />
          ))}
          <text x="264" y="344" className={s.count}>
            <tspan className={s.countNum}>+3</tspan>
          </text>
        </g>

        {/* planilha que entra no Discaaí */}
        <g className={s.sheet}>
          <rect x="26" y="44" width="126" height="84" rx="10" fill="#ffffff" stroke="#d9d7d1" />
          <rect x="26" y="44" width="126" height="22" rx="10" fill="#1f8a5c" />
          <rect x="26" y="56" width="126" height="10" fill="#1f8a5c" />
          <text x="38" y="59" className={s.sheetText}>{t.file}</text>
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x="38" y={76 + r * 15} width="40" height="6" rx="3" fill="#d9d7d1" />
              <rect x="86" y={76 + r * 15} width="54" height="6" rx="3" fill="#e8e6e1" />
            </g>
          ))}
        </g>

        {/* automações da Akiral */}
        {t.chips.map((c, i) => (
          <g key={c} className={s.chip} style={v({ "--i": i })}>
            <rect x="404" y={384 + i * 38} width="216" height="30" rx="15" fill="#ffffff" stroke="#e3e1dc" />
            <circle cx="424" cy={399 + i * 38} r="9" fill="#F26522" />
            <path d={`M419.6 ${399 + i * 38} l3 3 l5.2 -5.6`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="442" y={404 + i * 38} className={s.chipText}>{c}</text>
          </g>
        ))}

        {/* raposa */}
        <g className={s.fox} transform="translate(-16 234) scale(1.1)">
          <g className={s.hop}>
            <g className={s.tail}>
              <path d="M78 214 C26 214 4 160 30 118 C40 102 58 98 64 110 C68 118 60 124 54 132 C40 154 48 190 92 204 Z" fill="#F26522" />
              <path d="M30 118 C40 102 58 98 64 110 C68 118 60 124 56 129 C48 126 38 122 30 118 Z" fill="#FFF4E8" />
            </g>
            <g className={s.body}>
              <path d="M96 228 C66 228 56 204 62 176 C68 148 92 126 122 118 L152 112 C166 138 168 178 162 228 Z" fill="#F26522" />
              <path d="M70 212 C66 194 78 176 100 176 C118 176 126 192 122 208 C120 220 110 228 96 228 C84 228 74 222 70 212 Z" fill="#E45A1C" />
              <path d="M152 112 C166 138 168 178 162 228 L134 228 C138 194 136 156 140 124 Z" fill="#FFF4E8" />
              <rect x="136" y="168" width="13" height="60" rx="6.5" fill="#E45A1C" />
              <rect x="136" y="214" width="13" height="14" rx="5" fill="#2A2D32" />
            </g>
            <g className={s.paw}>
              <rect x="150" y="166" width="13" height="62" rx="6.5" fill="#F26522" />
              <rect x="150" y="214" width="13" height="14" rx="5" fill="#2A2D32" />
            </g>
            <g className={s.head}>
              <polygon points="148,80 150,38 170,70" fill="#E45A1C" />
              <polygon points="153,74 154,50 164,68" fill="#2A2D32" />
              <g className={s.ear}>
                <polygon points="162,72 178,34 186,72" fill="#F26522" />
                <polygon points="168,68 177,46 181,68" fill="#2A2D32" />
              </g>
              <path d="M140 94 C138 74 156 64 176 66 C192 68 200 78 208 88 L228 96 C224 104 216 108 206 108 C190 112 166 116 152 110 C144 106 140 100 140 94 Z" fill="#F26522" />
              <path d="M178 96 C194 92 210 92 228 96 C224 104 216 108 206 108 C194 111 182 108 178 102 Z" fill="#FFF4E8" />
              <path d="M144 100 C152 114 172 118 186 108 C172 106 158 104 144 100 Z" fill="#FFF4E8" />
              <circle cx="228" cy="96" r="5" fill="#2A2D32" />
              <g className={s.eye}>
                <ellipse cx="182" cy="84" rx="3.8" ry="4.8" fill="#2A2D32" />
                <circle cx="183.3" cy="82.3" r="1.3" fill="#fff" />
              </g>
              <path className={s.happy} d="M177 85 q5 -6 10 0" fill="none" stroke="#2A2D32" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
        </g>

        {/* aprovação */}
        <g className={s.approved}>
          <rect x="14" y="250" width="132" height="38" rx="19" fill="#0A0B0D" />
          <path d="M120 286 l10 14 l2 -14 Z" fill="#0A0B0D" />
          <circle cx="36" cy="269" r="10" fill="#F26522" />
          <path d="M31 269 l3.4 3.4 l6 -6.4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="54" y="275" className={s.approvedText}>{t.approved}</text>
        </g>
      </svg>
    </div>
  );
}
