import { href, type Locale } from "@/lib/i18n";

/**
 * Dados institucionais. Itens `null` ficam ocultos no site até serem confirmados
 * (ver docs/brand/00-decisoes.md — L1–L3, D4, D5).
 */
export const config = {
  name: "Akiral",
  url: "https://akiral.com",
  whatsapp: {
    number: "5551998841412",
    display: "+55 51 99884-1412",
  },
  email: null as string | null, // L1 — e-mail institucional
  /** L3: agenda de conversas no Cal.com (substituiu o Calendly em 30/11/2026). */
  calUrl: "https://cal.com/akiral-software/conversa" as string | null,
  calLabel: "Cal.com",
  /**
   * P24: vídeo 3D da raposa na capa (16:9, raposa à direita, espaço livre à esquerda).
   * Coloque os arquivos em public/video/ e preencha aqui; enquanto for null, a capa usa a animação.
   * Ex.: { src: "/video/akiral-raposa.mp4", webm: "/video/akiral-raposa.webm", poster: "/video/akiral-raposa.jpg" }
   */
  heroVideo: {
    src: "/hero/aki-fluxo.mp4",
    poster: "/hero/aki-fluxo.webp",
  } as null | { src: string; poster: string; webm?: string },
  /** Vídeo da seção "Acompanhe a Aki" (capítulos em 0 s, 2,5 s e 5 s sincronizados com este arquivo). */
  workflowVideo: { src: "/hero/aki.mp4", poster: "/hero/aki.webp" },
  /** P25: filme vertical da Aki na capa (storyboard em 3 cenas, vozes PT/EN, legendas WebVTT). */
  heroFilm: {
    pt: { src: "/hero/aki-filme-pt.mp4", poster: "/hero/aki-filme-pt.webp", captions: "/hero/aki-filme-pt.vtt" },
    en: { src: "/hero/aki-filme-en.mp4", poster: "/hero/aki-filme-en.webp", captions: "/hero/aki-filme-en.vtt" },
  } as null | Record<"pt" | "en", { src: string; poster: string; captions: string }>,
  legal: null as { company: string; cnpj: string; city: string } | null, // L2
  /** D4 — fundadores (Sobre e Investir). `linkedin`/`photo` null = não exibe link/foto (usa iniciais). */
  people: [
    { name: "Arthur Renck Hoffmann", role: { pt: "Cofundador", en: "Co-founder" }, linkedin: "https://www.linkedin.com/in/arthur-hoffmann-923b02167/", photo: null },
    { name: "Luis Henrique Grings", role: { pt: "Cofundador", en: "Co-founder" }, linkedin: "https://www.linkedin.com/in/luishenriquegrings/", photo: null },
  ] as { name: string; role: { pt: string; en: string }; linkedin: string | null; photo: string | null }[],
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${config.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Destino do "Fale com a gente": a agenda, se existir; senão a página de contato. */
export function talkLink(locale: Locale) {
  return config.calUrl ? { href: config.calUrl, external: true } : { href: href("contact", locale), external: false };
}
