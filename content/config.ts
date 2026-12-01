import { href, type Locale } from "@/lib/i18n";

/**
 * Dados institucionais. Itens `null` ficam ocultos no site até serem confirmados
 * (ver docs/brand/00-decisoes.md — L1–L3, D4, D5).
 */
export const config = {
  name: "Akiral",
  url: "https://akiral.com",
  /** Canal único de contato, suporte e investidores. */
  email: "contato@akiral.com",
  /** L3: agenda de conversas no Cal.com (substituiu o Calendly em 30/11/2026). */
  calUrl: "https://cal.com/akiral-software/conversa" as string | null,
  calLabel: "Cal.com",
  /**
   * Vídeo de fundo da capa (16:9, em loop, sem som): vendedora ligando pelo Discaaí, caminhoneiro
   * atendendo, dono de estética automotiva confirmando o agendamento e fim do dia. A ação fica à direita;
   * o degradê cobre a esquerda, onde está o texto. null = capa com as telas do Discaaí.
   */
  heroVideo: {
    src: "/hero/capa-loop.mp4",
    webm: "/hero/capa-loop.webm",
    poster: "/hero/capa-loop.webp",
  } as null | { src: string; poster: string; webm?: string },
  /** Vídeo da seção "Acompanhe a Aki" (capítulos em 0 s, 2,5 s e 5 s sincronizados com este arquivo). */
  workflowVideo: { src: "/hero/aki.mp4", poster: "/hero/aki.webp" },
  /** P25: filme vertical da Aki na capa (storyboard em 3 cenas, vozes PT/EN, legendas WebVTT). */
  heroFilm: null as null | Record<"pt" | "en", { src: string; poster: string; captions: string }>,
  legal: null as { company: string; cnpj: string; city: string } | null, // L2
  /** D4 — fundadores (Sobre e Investir). `linkedin`/`photo` null = não exibe link/foto (usa iniciais). */
  people: [
    { name: "Arthur Renck Hoffmann", role: { pt: "Cofundador", en: "Co-founder" }, linkedin: "https://www.linkedin.com/in/arthur-hoffmann-923b02167/", photo: null },
    { name: "Luis Henrique Grings", role: { pt: "Cofundador", en: "Co-founder" }, linkedin: "https://www.linkedin.com/in/luishenriquegrings/", photo: null },
  ] as { name: string; role: { pt: string; en: string }; linkedin: string | null; photo: string | null }[],
} as const;

/** Link mailto: para contato@akiral.com, com assunto pré-preenchido. */
export function mailUrl(subject?: string) {
  return `mailto:${config.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
}

/** Destino do "Fale com a gente": a agenda, se existir; senão a página de contato. */
export function talkLink(locale: Locale) {
  return config.calUrl ? { href: config.calUrl, external: true } : { href: href("contact", locale), external: false };
}
