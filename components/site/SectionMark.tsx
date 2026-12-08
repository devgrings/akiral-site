import x from "./startup.module.css";

/**
 * Marca de troca de seção: número, um fio que se desenha ao entrar na tela e o nome da seção.
 * Sem etiqueta nem caixa; o fio é o que avisa que começou outra parte da página.
 */
export function SectionMark({ n, label }: { n?: string; label: string }) {
  return (
    <div className={x.mark} data-reveal>
      {n && <span className={x.markNum}>{n}</span>}
      <span className={x.markLine} aria-hidden="true"><i /></span>
      <span className={x.markLabel}>{label}</span>
    </div>
  );
}
