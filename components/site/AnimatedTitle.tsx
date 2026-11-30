import { Fragment, type CSSProperties } from "react";
import s from "./home.module.css";

// deslocamentos fixos (sem aleatoriedade, para o HTML do servidor e do navegador baterem)
const scatter = [
  { r: -16, x: -0.05, y: -0.32 }, { r: 11, x: 0.04, y: 0.26 }, { r: -7, x: -0.02, y: -0.18 },
  { r: 14, x: 0.05, y: 0.3 }, { r: -11, x: -0.04, y: -0.24 }, { r: 8, x: 0.03, y: 0.2 },
  { r: -9, x: -0.03, y: 0.16 }, { r: 12, x: 0.02, y: -0.22 },
];

/**
 * Título do herói: as palavras sobem por trás de uma máscara; a palavra "manual" chega com as letras
 * tortas e fora do lugar e se alinha (o trabalho manual vira sistema). Ponto final só se o texto tiver.
 */
export function AnimatedTitle({ text, messy = "manual", className, id }: { text: string; messy?: string; className?: string; id?: string }) {
  const hasDot = /\.$/.test(text);
  const words = text.replace(/\.$/, "").split(" ");
  return (
    <h1 className={className} id={id} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const style = { "--i": i } as CSSProperties;
          const last = i === words.length - 1;
          const node = w.toLowerCase() === messy ? (
            <span className={s.messy} style={style}>
              {w.split("").map((ch, j) => {
                const m = scatter[j % scatter.length];
                return <span key={j} style={{ "--r": `${m.r}deg`, "--x": `${m.x}em`, "--y": `${m.y}em`, "--j": j } as CSSProperties}>{ch}</span>;
              })}
            </span>
          ) : (
            <span className={s.word} style={style}>
              <span>{w}{last && hasDot && <span className={s.dot}>.</span>}</span>
            </span>
          );
          return <Fragment key={i}>{node}{last ? null : " "}</Fragment>;
        })}
      </span>
    </h1>
  );
}
