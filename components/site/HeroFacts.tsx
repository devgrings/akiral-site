import s from "./hero-facts.module.css";

/** Resumo da capa deitado: "O que fazemos: resposta", depois o próximo, na mesma linha, com divisórias finas. */
export function HeroFacts({ items }: { items: readonly { label: string; text: string }[] }) {
  return (
    <dl className={s.facts}>
      {items.map((f) => (
        <div key={f.label} className={s.item}>
          <dt>{f.label}</dt>
          <dd>{f.text}</dd>
        </div>
      ))}
    </dl>
  );
}
