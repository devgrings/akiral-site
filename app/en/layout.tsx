/** Conteúdo em inglês: marca o idioma do bloco (o <html> raiz é pt-BR). */
export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <div lang="en">{children}</div>;
}
