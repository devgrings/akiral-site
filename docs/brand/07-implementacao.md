# Marco 7 — Design & Development

Status: 🟡 implementado, aguardando revisão. Rodar: `npm run dev` → http://localhost:3000

## O que foi construído

| Área | Arquivos |
|---|---|
| Rotas PT (raiz) | `app/page.tsx`, `app/projetos/`, `app/projetos/[slug]/`, `app/sobre/`, `app/contato/`, `app/privacidade/` |
| Rotas EN | `app/en/…` (`work`, `work/[slug]`, `about`, `contact`, `privacy`); `app/en/layout.tsx` marca `lang="en"` |
| Conteúdo | `content/dictionary.ts` (PT/EN, mesmo tipo — tradução faltando não compila), `content/cases.ts`, `content/config.ts` |
| Seções e páginas | `components/site/` (cabeçalho, rodapé, home, vitrine, demonstrações, caso, sobre, contato, privacidade) |
| Design system | `components/ui/`, `app/styles/tokens.css` (Marco 5) |
| Formulário | `app/actions/contact.ts` (Server Action, campo isca, limite por IP, Resend opcional) + `components/site/ContactForm.tsx` |
| SEO | `lib/seo.ts` (título, descrição, canônica, hreflang, Open Graph), `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, JSON-LD `Organization` e `CreativeWork` |
| Capturas | `public/cases/*` — reais, 2880×1800 (desktop) e 1000×2166 (celular), feitas em 2026-11-29 |

Todas as 25 páginas são estáticas (SSG); só o envio do formulário roda no servidor.

## Verificado

- Build de produção sem erros; HTML das páginas sem aninhamento inválido.
- Demonstrações executam até o fim e podem ser reexecutadas; com movimento reduzido mostram tudo pronto.
- Vitrine de projetos com abas por teclado e `?projeto=slug` para reuniões.
- Formulário: validação, mensagens de erro, valores preservados após erro, aviso de "não configurado" com WhatsApp.
- Celular (375 px): sem rolagem horizontal; menu móvel abre e fecha (Esc).
- Inglês: textos, `lang="en"`, hreflang e canônica corretos.

## Limitações conhecidas

- `<html lang>` é sempre `pt-BR`; as páginas em inglês marcam o idioma no bloco principal (`lang="en"`). Trocar exige layouts raiz separados — avaliar no Marco 8.
- Fontes ainda são as substitutas (Geist, Source Serif 4, Geist Mono) até a licença (I6).

## Pendências de conteúdo (não bloqueiam a revisão)

| Item | Onde entra |
|---|---|
| Relato "o que precisava mudar" de cada cliente (D2) | `content/cases.ts` — nova seção no caso |
| Crédito do Discaaí (D3) | `content/cases.ts` |
| Pessoas: nomes, papéis, fotos (D4) | `content/config.ts → people` (a seção aparece sozinha) |
| E-mail institucional, Cal.com, CNPJ (L1–L3) | `content/config.ts` |
| Provedor do formulário (D5) | variáveis em `.env` (ver `.env.example`) |
| Domínios próprios dos sites de clientes (F4) | `content/cases.ts → url` |
