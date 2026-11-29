# Marco 4 — Identidade visual

Status: 🟡 proposta. Board interativo: `explorations/identidade/index.html` (rodar `node scripts/serve-explorations.mjs` → http://localhost:4100/identidade/).
Base aprovada: Território B · Sistema Vivo + toques do A · Caderno (P5).

## 1. Símbolo e assinatura — Ápice (aprovado, I2)

- **Construção:** grade de 40 u. Ápice em (20, 6); pernas até (7, 35) e (33, 35); traço 6 u com pontas e junção arredondadas; ponto r 4,6 u em (20, 25,5).
- **Significado:** a barra do A vira um ponto — o sistema trabalhando no centro da estrutura.
- **Área de proteção:** diâmetro do ponto (≈ 9 u) em todos os lados.
- **Tamanho mínimo:** símbolo 16 px; assinatura 88 px de largura.
- **Assinatura:** "akiral" em minúsculas, sans da marca, peso 600, espaçamento −4,5%. Desenho customizado do wordmark sobre a fonte licenciada fica para depois da compra da licença.
- **Versões:** claro, escuro, monocromático (ponto na cor do traço), sobre imagem (branco), ícone de app (quadrado arredondado), avatar (círculo), favicon 32/16 px (traço reforçado), elemento gráfico.
- **Proibido:** girar, contornar, sombra, gradiente, alterar a proporção do ponto, ponto em cor fora da paleta.

## 2. Paleta — escolher uma

| | P1 · Grafite & Sinal | P2 · Tinta & Cobalto | P3 · Mineral & Cobre |
|---|---|---|---|
| Fundo | #F7F7F4 | #F2F1EC | #EFEDE7 |
| Superfície | #FFFFFF | #FFFFFF | #FAF9F6 |
| Texto | #111418 | #14161A | #17191C |
| Texto 2 | #4D545E | #4B4F57 | #4E5257 |
| Texto 3 | #666D76 | #666A70 | #676B70 |
| Painel | #1B2026 | #1D2026 | #22252A |
| Acento (texto em claro) | #0B7A4F | #2438FF | #A8501F |
| Acento (em escuro / fundo) | #16C47F | #8E9BFF | #E0A27C |
| Ideia | Acento = "sistema funcionando" | Caneta técnica, continuidade editorial | Material, quente, o mais distinto |
| Risco | Verde lido como "sucesso"/fintech | Azul é comum em tecnologia | Pode lembrar o laranja antigo |

**Contraste calculado (WCAG 2.2)** — todos os pares de uso previsto passam AA:

| Par | P1 | P2 | P3 |
|---|---|---|---|
| Texto / fundo | 17,2 | 16,0 | 15,1 |
| Texto 2 / fundo | 7,1 | 7,3 | 6,7 |
| Texto 3 / fundo | 4,9 | 4,8 | 4,6 |
| Acento / fundo | 5,0 | 6,0 | 4,7 |
| Acento escuro / painel | 7,2 | 6,4 | 7,1 |
| Texto do botão / botão | 6,8 | 6,8 | 5,5 |

Regras comuns: um único acento; acento nunca em grandes áreas de fundo claro; texto terciário só ≥ 14 px; violeta e lavanda descartados (I4).

## 3. Tipografia

| Papel | Licenciada (alvo) | Substituta gratuita | Uso |
|---|---|---|---|
| Sans — títulos, texto, interface | ABC Diatype (Dinamo) | Geist | 400/500/600; títulos com −4 a −5% de espaçamento |
| Serifa itálica — ênfase | GT Super Text Italic (Grilli Type) | Source Serif 4 Italic | 1–3 palavras por título, nunca texto corrido |
| Mono — demonstrações, legendas, dados | ABC Diatype Mono (Dinamo) | Geist Mono | logs, "fig.", rótulos técnicos |

Escala (px, fluida via `clamp()` entre 375 e 1440): display 88 · h1 64 · h2 44 · h3 28 · lead 20 · body 16 · small 14 · mono 12. Linha de texto ≤ 68 caracteres.

Pendência: orçamento das licenças web (Dinamo, Grilli) antes do Marco 7.

## 4. Linguagem gráfica

| Elemento | Função |
|---|---|
| Cartão de sistema | Representa módulo/etapa; profundidade sutil indica camada |
| Conexão com fluxo | Dados passando entre sistemas; anima só quando a etapa está ativa |
| Ponto de status | Deriva do Ápice; indica "funcionando" |
| Selo "Demonstração" | Obrigatório em toda simulação |
| Legenda técnica "fig." (do A) | Identifica capturas e esquemas |
| Grid de 12 colunas | Composição assimétrica (8 + 4) |
| Moldura de dispositivo | Projetos em desktop + celular, sempre com captura real |

## 5. Decisão necessária

Escolher **P1, P2 ou P3** (ou ajustar uma). Recomendação: **P1 · Grafite & Sinal** — o acento carrega significado (estado ativo do sistema), conversa com o ponto do Ápice e diferencia a Akiral do azul genérico e do violeta de IA.
