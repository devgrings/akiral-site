# Marco 6 — Arquitetura digital

Status: 🟡 proposta. Wireframes: `explorations/wireframes/index.html` (http://localhost:4100/wireframes/).

## 1. Premissa que orienta tudo

O visitante principal chega **depois de um contato ativo** — quase sempre por WhatsApp. Logo:

- **Celular primeiro.** A primeira visita provavelmente acontece no telefone, dentro do WhatsApp. Toda seção é desenhada primeiro para 375 px.
- **Confirmação em 60 segundos.** Capa → projetos → pessoas → contato, sem obstáculos.
- **O site também é ferramenta de reunião.** Em uma chamada, a Akiral compartilha a tela: cada projeto e cada demonstração precisa de URL própria (âncora) e controle manual.

## 2. Sitemap e URLs

Português na raiz, inglês em `/en`. Slugs traduzidos; `hreflang` liga cada par.

| Página | PT | EN | Indexada |
|---|---|---|---|
| Início | `/` | `/en` | sim |
| Projetos (índice) | `/projetos` | `/en/work` | sim |
| Estudo de caso | `/projetos/[slug]` | `/en/work/[slug]` | sim |
| Sobre | `/sobre` | `/en/about` | sim |
| Contato | `/contato` | `/en/contact` | sim |
| Privacidade (LGPD) | `/privacidade` | `/en/privacy` | sim |
| Design system | `/sistema` | — | não (oculta em produção) |
| 404 | — | — | não |

Slugs dos casos: `max-estetica-automotiva`, `rotta-garage`, `garagem-clean-car`, `discaai` (iguais nos dois idiomas — são nomes próprios).

**Competências e Abordagem não ganham página própria** por enquanto: são seções da home (`/#competencias`, `/#abordagem`). Com o conteúdo atual, páginas separadas ficariam vazias. Quando houver casos de automação dedicados, Competências vira página.

### Navegação

| Item | Destino |
|---|---|
| Projetos | `/projetos` |
| Competências | `/#competencias` |
| Abordagem | `/#abordagem` |
| Sobre | `/sobre` |
| PT / EN | página equivalente no outro idioma |
| **Converse conosco** (CTA) | `/contato` |

Celular: menu em painel com os mesmos itens + WhatsApp direto. Rodapé repete a navegação, canais de contato e (no lançamento) CNPJ.

## 3. Home — especificação seção a seção

| # | Seção | Conteúdo | Componentes | Prova |
|---|---|---|---|---|
| 1 | **Capa** | Eyebrow "Engenharia digital aplicada" · H1 "Transformamos trabalho manual em *sistemas.*" · subtítulo · CTAs "Converse conosco" / "Ver projetos" · demonstração **Atendimento** (mensagem → agente → agenda → registro) | Eyebrow, Button, SystemCard, FlowLine, LogPanel, DemoBadge | Demonstração rotulada |
| 2 | **Projetos selecionados** `#projetos` | Abas com os 4 projetos: desktop + celular, segmento, cidade, 3–4 recursos, "Estudo de caso" e "Ver no ar". Link "Todos os projetos" | Tabs (onDark), BrowserFrame, PhoneFrame, Badge, Caption | Capturas reais |
| 3 | **Competências** `#competencias` | 3 frentes, cada uma com um exemplo concreto ligado à prova: **Automação** (→ demonstração da seção 4), **Plataformas e sites** (→ agenda da Garagem Clean Car), **Software sob medida** (→ Discaaí). Nota: "IA aplicada entra onde resolve: interpretar mensagens, classificar, extrair dados." | SectionHeader, SystemCard, TextLink | Links para casos |
| 4 | **Em funcionamento** `#demonstracoes` | 2 demonstrações em abas: **Automação comercial** (novo lead → classificação → atendimento → follow-up → reunião → CRM) e **Integração** (site → API → processamento → banco → sistema → painel). Botão "Executar" | Tabs, SystemCard, FlowLine, LogPanel, Button accent, DemoBadge | Rotuladas como demonstração |
| 5 | **Abordagem** `#abordagem` | 4 fases que agrupam as 8 etapas: **Entender** (discovery, estratégia) · **Projetar** (arquitetura, design) · **Construir** (desenvolvimento, validação) · **Evoluir** (implementação, evolução) | SectionHeader, lista numerada com legenda mono | Metodologia |
| 6 | **Sobre (prévia)** | 3–4 linhas do manifesto + pessoas (foto, nome, papel) + "Conheça a Akiral" → `/sobre` | Caption, cartões de pessoa | Pessoas reais |
| 7 | **Contato** | "Vamos conversar sobre o seu processo." · WhatsApp · e-mail · agendar conversa | Button, TextLink | — |
| 8 | **Rodapé** | Assinatura, navegação, canais, idioma, © e CNPJ (no lançamento) | — | — |

**Fora da home, por decisão:** mural de logos de ferramentas, contadores, depoimentos, preços.

## 4. Estudo de caso — modelo

1. **Cabeçalho**: nome, tipo (cliente / produto), segmento, cidade, ano, botões "Ver no ar" e "Próximo projeto".
2. **Captura principal** desktop + celular.
3. **Contexto** — quem é o negócio. *(precisa de informação de vocês)*
4. **O que precisava mudar** — o trabalho manual ou a limitação anterior. *(precisa de informação de vocês; sem ela, a seção é omitida — nada é inventado)*
5. **O que construímos** — recursos verificáveis, cada um com captura (ex.: agenda Cal.com com confirmação e remarcação; galeria filtrável; status ao vivo).
6. **Como funciona** — um diagrama simples do fluxo principal (ex.: visitante escolhe horário → confirmação por e-mail → remarcação pelo link).
7. **Tecnologias** — stack e integrações (ex.: site estático, Cloudflare Pages / Netlify, Cal.com, Google Maps, WhatsApp).
8. **Rodapé do caso** — "Ver no ar" + próximo projeto + CTA de contato.

Conteúdo já verificável hoje (Marco 1): recursos, integrações, segmento, cidade. Pendente: contexto, problema anterior, ano de entrega, crédito correto do Discaaí.

## 5. Sobre

Manifesto (propósito, visão, missão — Marco 2) · princípios ("o que a Akiral nunca faz") · pessoas · como trabalhamos (link para Abordagem) · onde estamos.

## 6. Contato

- **Canais**: WhatsApp (+55 51 99884-1412), e-mail institucional *(pendente)*, agendamento Cal.com *(pendente)*.
- **Formulário curto**: nome, e-mail, empresa, mensagem ("qual processo você quer resolver?"). Sem campos de orçamento ou porte — conversa, não funil.
- **Envio**: Server Action do Next.js → e-mail para a Akiral *(provedor a definir: Resend, SMTP da Hostinger ou outro)*. Proteção anti-spam com campo isca + limite por IP, sem CAPTCHA visual.
- **Expectativa**: texto de retorno só se vocês puderem cumprir (ex.: "respondemos em até um dia útil").

## 7. Jornadas

| Jornada | Caminho | O que a arquitetura garante |
|---|---|---|
| **J1 · Empresário contatado** (celular, via WhatsApp) | link → capa → projetos (abas) → pessoas → WhatsApp | Capa entende-se em 5 s; projetos na 2ª dobra; WhatsApp sempre a um toque |
| **J2 · Influenciador técnico** (sócio, TI) | home → estudo de caso → tecnologias → abordagem | Casos com stack e fluxo; metodologia explícita |
| **J3 · Empresa estrangeira** | `/en` → work → contact | Inglês completo, e-mail como canal principal |
| **J4 · Reunião com tela compartilhada** | `/#projetos` → aba do projeto → "Ver no ar" → `/#demonstracoes` → "Executar" | Âncoras por seção e por projeto (`/?projeto=rotta-garage#projetos`); demos com controle manual |

## 8. SEO técnico e metadados

- Título e descrição por página e idioma; `alternates.languages` (hreflang) e canônica.
- `sitemap.xml` e `robots.txt` gerados pelo Next.js; `/sistema` excluída.
- Imagem Open Graph por página (gerada com `next/og`) — principalmente para links enviados por WhatsApp.
- JSON-LD: `Organization` (home), `CreativeWork` (casos).
- `html lang` correto por idioma.

## 9. Implementação proposta (para o Marco 7)

- **Rotas**: segmento `app/[locale]/…` com `pt` e `en` gerados estaticamente; o português é servido na raiz por reescrita (sem `/pt` visível).
- **Conteúdo**: `content/pt.ts` e `content/en.ts` com o mesmo tipo TypeScript (o compilador acusa tradução faltando). Casos em `content/cases/*.ts`.
- **Tudo estático** (SSG), exceto a Server Action do formulário.
- **Imagens**: capturas reais em alta resolução via `next/image` (AVIF/WebP).
- **Analytics**: proposta sem cookies (ex.: Plausible ou Umami) ou nenhum — evita banner de cookies. *(decisão)*

## 10. Decisões necessárias para o Marco 7

1. Aprovar sitemap, URLs e ordem da home.
2. **Contexto dos casos**: para cada site, 2–3 frases sobre o negócio e o que mudou (ou autorização para omitir essa seção).
3. **Discaaí**: como creditar (ex.: "produto desenvolvido pela Akiral" ou "em parceria com Arthur Renck")?
4. **Pessoas**: nomes, papéis e fotos para Sobre.
5. **Formulário**: provedor de e-mail e o endereço que recebe as mensagens.
6. **Analytics**: sem cookies ou nenhum.
7. **Prazo de resposta** que pode ser prometido no contato.
