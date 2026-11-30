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
  /** L3 — agenda de conversas (Calendly do "Agendar demo" do site antigo). */
  calUrl: "https://calendly.com/arthur-renck3/book-demo" as string | null,
  calLabel: "Calendly",
  legal: null as { company: string; cnpj: string; city: string } | null, // L2
  /** D4 — pessoas exibidas em Sobre. Vazio = seção oculta. */
  people: [] as { name: string; role: { pt: string; en: string }; photo: string }[],
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${config.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Destino do "Fale com a gente": a agenda, se existir; senão a página de contato. */
export function talkLink(locale: Locale) {
  return config.calUrl ? { href: config.calUrl, external: true } : { href: href("contact", locale), external: false };
}
