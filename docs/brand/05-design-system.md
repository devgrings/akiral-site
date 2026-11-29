# Marco 5 — Design system

Status: 🟡 proposta. **A fonte da verdade é o código**; este documento resume princípios e regras.

- Tokens: `app/styles/tokens.css` (prefixo `--ak-`)
- Fontes: `app/fonts.ts` (substitutas até a licença — I6)
- Componentes: `components/ui/`
- Documentação viva: rota `/sistema` (`npm run dev` → http://localhost:3000/sistema). Oculta em produção, salvo `SHOW_DESIGN_SYSTEM=1`; sempre `noindex`.

## 1. Arquitetura de tokens

**Primitivos → semânticos → componentes.** Componentes nunca usam primitivos nem hex direto.

| Grupo | Tokens | Regra |
|---|---|---|
| Cor | `--ak-color-bg, surface, surface-sunken, text, text-2, text-3, border, border-strong, panel, panel-2, panel-border, on-panel, on-panel-2, accent, accent-text, on-accent, accent-subtle, danger, focus` | `accent` (#16C47F) só em fundos, status e sobre painel; texto/link em claro usa `accent-text` (#0B7A4F). `text-3` só ≥ 14 px. |
| Tipografia | `--ak-font-sans/serif/mono`, `--ak-text-display…mono`, `--ak-leading-*`, `--ak-tracking-*`, `--ak-measure` | Escala fluida 375→1440 px. Serifa itálica só em 1–3 palavras por título (`<Em>`). |
| Espaço | `--ak-space-1…24` (base 4 px), `--ak-space-section` | Nada de valores avulsos. |
| Layout | `--ak-container` 1240, `--ak-gutter`, `--ak-grid-gap` | Grid de 12 colunas; breakpoints 640 · 900 · 1200. |
| Forma | `--ak-radius-xs…xl, pill`, `--ak-shadow-1…3`, `--ak-ring` | Sombra 3 só para molduras de dispositivo. |
| Movimento | `--ak-dur-fast 150 · base 250 · slow 500 · flow 1000`, `--ak-ease-standard`, `--ak-ease-exit` | Com `prefers-reduced-motion`, durações viram 0 e fluxos param. |
| Camadas | `--ak-z-nav 50 · overlay 80 · toast 90` | — |

## 2. Componentes

| Componente | Arquivo | Variantes / estados |
|---|---|---|
| `Container` | primitives | — |
| `Button` | primitives | primary (grafite), secondary, ghost, accent (só ações de sistema, ex.: "Executar demonstração"); md/sm; `onDark`; hover, active, focus-visible, disabled; vira `<a>` com `href` (`external` abre nova aba) |
| `TextLink` | primitives | hover, focus |
| `Badge`, `DemoBadge` | primitives | neutral, demo, accent. `DemoBadge` é obrigatório em toda simulação (F3) |
| `StatusDot` | primitives | active (pulso), idle, error |
| `Eyebrow` | primitives | pílula com status ativo |
| `Caption` | primitives | legenda técnica "fig. NN — Título · texto" |
| `SectionHeader`, `Em` | primitives | rótulo mono (2 col) + título (8 col) + descrição |
| `SystemCard` | system | light/dark; default, dim, active |
| `FlowLine` | system | inativa, ativa (fluxo animado) |
| `LogPanel` | system | revelação progressiva via `visible`; `role="log"` + `aria-live` |
| `BrowserFrame`, `PhoneFrame` | system | sempre com captura real, via `next/image` |
| `Tabs` | Tabs (client) | WAI-ARIA: ←/→, Home/End, foco itinerante; `onDark` |
| `Field` | Field (client) | input/textarea; default, hover, focus, erro (`aria-invalid` + `role="alert"`), disabled, obrigatório |

## 3. Princípios de movimento

1. **Movimento explica estado** (etapa ativa, dado passando, conteúdo revelado). Nunca decora.
2. **O usuário controla demonstrações**: botão para executar/reexecutar; nada em loop infinito chamando atenção, exceto o ponto de status.
3. **Sem scroll hijacking**, sem parallax pesado; animações por scroll apenas revelam (opacidade/translação ≤ 16 px).
4. **Navegação nunca depende de animação**: conteúdo existe no HTML e é legível sem JS.
5. **Celular**: demonstrações viram sequência vertical estática com o mesmo conteúdo.
6. **Reduzir movimento**: respeitado globalmente pelos tokens.

## 4. Acessibilidade (WCAG 2.2 AA)

- Contrastes calculados para todos os pares de uso (ver `04-identidade-visual.md`).
- Foco visível em todo elemento interativo (`--ak-ring`, 2 px).
- Alvos de toque ≥ 36 px (botão sm) e 44 px (padrão).
- Rótulos visíveis em campos; erros associados por `aria-describedby`.
- Imagens de projeto com `alt` descritivo; esquemas decorativos com `aria-hidden`, demonstrações com `aria-label`.

## 5. Transição do código legado

A home atual ainda usa `app/globals.css` e as fontes antigas (Instrument Serif, Inter Tight, JetBrains Mono). No Marco 7 a home é reconstruída sobre os tokens `--ak-*` e os estilos/fontes legados são removidos.
