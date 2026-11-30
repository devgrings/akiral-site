/**
 * Projetos do portfólio. Regra F3: só informação verificável nos próprios sites
 * (auditoria do Marco 1, 2026-11-29). "O que precisava mudar" fica de fora até
 * haver relato do cliente (D2). Crédito do Discaaí pendente (D3).
 *
 * P14 (pedido do cliente, 2026-11-29): os projetos de clientes aparecem sem o nome
 * real, sem link para o site e sem cidade (só o estado). As capturas têm logotipo,
 * nome e endereço desfocados ou removidos. O Discaaí é o projeto principal.
 */
type L = { pt: string; en: string };

export type Case = {
  slug: string;
  name: L;
  kind: "client" | "product";
  segment: L;
  location: L | null;
  summary: L;
  context: L;
  highlights: L[];
  built: { title: L; text: L }[];
  flow: { title: L; steps: L[] };
  /** Nomes de produto ficam como texto; termos genéricos levam tradução. */
  stack: (string | L)[];
  images: { desktop: string; mobile: string };
  /** Só no produto próprio: site público do produto (P22). Clientes nunca levam link (P14). */
  site?: string;
  /** As telas mostram dados de exemplo, não números reais; o site sinaliza isso (P22, F3). */
  sampleData?: boolean;
  /** Telas extras na página do projeto. */
  gallery?: { src: string; caption: L }[];
};

const WEB_APP: L = { pt: "Aplicação web", en: "Web application" };
const STATIC_SITE: L = { pt: "Site estático", en: "Static site" };
const HTML_CSS_JS: L = { pt: "HTML, CSS e JavaScript", en: "HTML, CSS and JavaScript" };

export const cases: Case[] = [
  {
    slug: "discaai",
    name: { pt: "Discaaí", en: "Discaaí" },
    kind: "product",
    segment: { pt: "Software · vendas por telefone", en: "Software · phone sales" },
    location: null,
    summary: {
      pt: "Da planilha ao fechamento: fila inteligente, WhatsApp em um clique e painel de receita.",
      en: "From spreadsheet to close: smart queue, one-click WhatsApp and a revenue dashboard.",
    },
    context: {
      pt: "Plataforma para times de vendas que trabalham por ligação. Substitui a planilha de contatos por uma fila organizada e mostra, num painel, quanto as ligações trouxeram.",
      en: "A platform for sales teams that work the phones. It replaces the contact spreadsheet with an organised queue and shows, on a dashboard, how much the calls brought in.",
    },
    highlights: [
      { pt: "Importação de planilhas", en: "Spreadsheet import" },
      { pt: "Fila de ligações", en: "Call queue" },
      { pt: "Painel de receita", en: "Revenue dashboard" },
    ],
    built: [
      { title: { pt: "Importação", en: "Import" }, text: { pt: "A lista de contatos entra a partir da planilha que o time já usa.", en: "The contact list comes in from the spreadsheet the team already uses." } },
      { title: { pt: "Fila inteligente", en: "Smart queue" }, text: { pt: "Os contatos viram uma fila de ligações organizada.", en: "Contacts become an organised call queue." } },
      { title: { pt: "WhatsApp em um clique", en: "One-click WhatsApp" }, text: { pt: "Contato pelo WhatsApp direto da fila.", en: "WhatsApp contact straight from the queue." } },
      { title: { pt: "Painel de receita", en: "Revenue dashboard" }, text: { pt: "Um painel que mostra quanto entrou.", en: "A dashboard that shows how much came in." } },
    ],
    flow: {
      title: { pt: "Os três passos do produto", en: "The product's three steps" },
      steps: [
        { pt: "Importa a planilha", en: "Import the spreadsheet" },
        { pt: "Liga pelo WhatsApp", en: "Call via WhatsApp" },
        { pt: "Vê o dinheiro entrar", en: "Watch the money come in" },
      ],
    },
    stack: [WEB_APP, "Cloudflare Workers"],
    // P22: telas reais do produto preenchidas com dados de exemplo só na captura (nada gravado na conta).
    images: { desktop: "/cases/discaai-exemplo-painel-desktop.jpg", mobile: "/cases/discaai-exemplo-discar-mobile.jpg" },
    sampleData: true,
    site: "https://discaai-site.arthur-renck3x.workers.dev/",
    gallery: [
      {
        src: "/cases/discaai-exemplo-discar-desktop.jpg",
        caption: {
          pt: "Tela de ligação: a fila à esquerda, o contato e o resultado no centro, o roteiro com o nome do contato à direita.",
          en: "Calling screen: the queue on the left, the contact and outcome in the middle, the script with the contact's name on the right.",
        },
      },
    ],
  },
  {
    slug: "estudio-de-detalhamento",
    name: { pt: "Estúdio de detalhamento", en: "Detailing studio" },
    kind: "client",
    segment: { pt: "Estética automotiva", en: "Car detailing" },
    location: { pt: "Paraná", en: "Paraná, Brazil" },
    summary: {
      pt: "Site e catálogo de trabalhos para um estúdio de detalhamento automotivo.",
      en: "Website and work catalogue for a car detailing studio.",
    },
    context: {
      pt: "Estúdio de detalhamento no Paraná que trabalha com polimento, vitrificação cerâmica, PPF e higienização interna, com produtos alemães. O acervo de trabalhos vem de anos de posts no Instagram do estúdio.",
      en: "A detailing studio in southern Brazil offering paint correction, ceramic coating, PPF and interior cleaning with German products. Its body of work comes from years of the studio's Instagram posts.",
    },
    highlights: [
      { pt: "Galeria filtrável · 64 carros", en: "Filterable gallery · 64 cars" },
      { pt: "Arquivo do Instagram · 517 fotos", en: "Instagram archive · 517 photos" },
      { pt: "WhatsApp com mensagem pronta", en: "WhatsApp with pre-filled message" },
    ],
    built: [
      { title: { pt: "Catálogo de trabalhos filtrável", en: "Filterable work catalogue" }, text: { pt: "64 carros organizados por serviço (polimento, vitrificação, PPF, interior e clássicos), cada um com suas fotos e o que foi feito.", en: "64 cars organised by service (paint correction, coating, PPF, interior and classics), each with its photos and the work done." } },
      { title: { pt: "Arquivo 2019–2023", en: "2019–2023 archive" }, text: { pt: "Uma foto de cada post antigo, 517 no total, navegáveis por ano.", en: "One photo from each older post, 517 in total, browsable by year." } },
      { title: { pt: "Seção de clássicos", en: "Classic cars section" }, text: { pt: "Página dedicada a carros antigos, com casos reais como um Fusca 1961 e uma Kombi 1974.", en: "A dedicated section for vintage cars, with real cases such as a 1961 Beetle and a 1974 VW Bus." } },
      { title: { pt: "Contato direto", en: "Direct contact" }, text: { pt: "Botões de WhatsApp com mensagens prontas para agendar ou pedir orçamento, avaliações do Google e mapa.", en: "WhatsApp buttons with pre-filled messages to book or request a quote, Google reviews and map." } },
    ],
    flow: {
      title: { pt: "Do Instagram ao orçamento", en: "From Instagram to quote" },
      steps: [
        { pt: "Visitante filtra os trabalhos pelo serviço", en: "Visitor filters work by service" },
        { pt: "Abre um carro e vê fotos e o que foi feito", en: "Opens a car to see photos and the work done" },
        { pt: "Chama no WhatsApp com a mensagem pronta", en: "Messages on WhatsApp with a pre-filled text" },
      ],
    },
    stack: [STATIC_SITE, "Cloudflare Pages", "WhatsApp", "Google Maps"],
    images: { desktop: "/cases/estudio-de-detalhamento-desktop.jpg", mobile: "/cases/estudio-de-detalhamento-mobile.jpg" },
  },
  {
    slug: "garagem-com-agenda-online",
    name: { pt: "Garagem com agenda online", en: "Garage with online booking" },
    kind: "client",
    segment: { pt: "Estética automotiva", en: "Car detailing" },
    location: { pt: "Rio Grande do Sul", en: "Rio Grande do Sul, Brazil" },
    summary: {
      pt: "Site com agenda online integrada e status de funcionamento em tempo real.",
      en: "Website with integrated online booking and live opening status.",
    },
    context: {
      pt: "Garagem de estética automotiva feita à mão no Rio Grande do Sul: lavagem detalhada, polimento de pintura e de vidros, faróis, interior e motos. Atendimento direto com quem faz o serviço, no tom de voz local da marca.",
      en: "A hand-finish car detailing garage in southern Brazil: detailed washing, paint and glass polishing, headlights, interiors and motorcycles. Customers talk directly to the people doing the work.",
    },
    highlights: [
      { pt: "Agenda online integrada", en: "Integrated online booking" },
      { pt: "Aberto/fechado ao vivo", en: "Live open/closed status" },
      { pt: "Antes e depois", en: "Before and after" },
    ],
    built: [
      { title: { pt: "Agenda online", en: "Online booking" }, text: { pt: "O cliente escolhe dia e horário no próprio site, recebe a confirmação por e-mail e pode remarcar ou cancelar pelo link.", en: "Customers pick a day and time on the site, get an email confirmation and can reschedule or cancel from the link." } },
      { title: { pt: "Status ao vivo", en: "Live status" }, text: { pt: "O site mostra se a garagem está aberta agora e quando abre de novo.", en: "The site shows whether the garage is open now and when it opens next." } },
      { title: { pt: "Serviços com processo", en: "Services with process" }, text: { pt: "Seis frentes de trabalho, cada uma com o passo a passo do que é feito e chamada para agendar.", en: "Six service lines, each with the step-by-step of what is done and a call to book." } },
      { title: { pt: "Antes e depois", en: "Before and after" }, text: { pt: "Comparação visual na revitalização de faróis.", en: "Visual comparison for headlight restoration." } },
    ],
    flow: {
      title: { pt: "Agendamento sem troca de mensagens", en: "Booking without back-and-forth" },
      steps: [
        { pt: "Cliente escolhe o dia na agenda do site", en: "Customer picks a day in the site's calendar" },
        { pt: "Reserva o horário em um minuto", en: "Books the slot in a minute" },
        { pt: "Recebe a confirmação por e-mail", en: "Receives an email confirmation" },
        { pt: "Remarca ou cancela pelo link, se precisar", en: "Reschedules or cancels via the link if needed" },
      ],
    },
    stack: [STATIC_SITE, "Netlify", "Cal.com", "Google Maps", "WhatsApp"],
    images: { desktop: "/cases/garagem-com-agenda-online-desktop.jpg", mobile: "/cases/garagem-com-agenda-online-mobile.jpg" },
  },
  {
    slug: "estetica-com-leva-e-traz",
    name: { pt: "Estética com leva e traz", en: "Detailing with pickup" },
    kind: "client",
    segment: { pt: "Estética automotiva", en: "Car detailing" },
    location: { pt: "Rio Grande do Sul", en: "Rio Grande do Sul, Brazil" },
    summary: {
      pt: "Agendamento com confirmação por e-mail, remarcação e opção de busca do veículo.",
      en: "Booking with email confirmation, rescheduling and optional vehicle pickup.",
    },
    context: {
      pt: "Estética automotiva no Rio Grande do Sul para carros, motos e camionetes, que também lava tapetes residenciais. Atende com hora marcada e oferece buscar e devolver o veículo.",
      en: "A car detailing business in southern Brazil serving cars, motorcycles and pickups, which also cleans household rugs. Works by appointment and offers vehicle pickup and return.",
    },
    highlights: [
      { pt: "Agendamento com confirmação", en: "Booking with confirmation" },
      { pt: "Busca e entrega do veículo", en: "Vehicle pickup and return" },
      { pt: "Galeria com fotos e vídeos", en: "Photo and video gallery" },
    ],
    built: [
      { title: { pt: "Agendamento online", en: "Online booking" }, text: { pt: "Serviço, dia e horário escolhidos no site, com confirmação por e-mail e remarcação pelo link.", en: "Service, day and time chosen on the site, with email confirmation and rescheduling via link." } },
      { title: { pt: "Busca do veículo", en: "Vehicle pickup" }, text: { pt: "Opção \"Buscar o veículo\" no próprio formulário, com o endereço de retirada.", en: "A \"Pick up the vehicle\" option right in the form, with the pickup address." } },
      { title: { pt: "Como funciona", en: "How it works" }, text: { pt: "Três passos claros: marcar, trazer ou pedir a busca, receber pronto.", en: "Three clear steps: book, drop off or request pickup, get it back ready." } },
      { title: { pt: "Galeria da garagem", en: "Garage gallery" }, text: { pt: "Fotos e vídeos do Instagram e do Google, com navegação por gesto e tela cheia.", en: "Photos and videos from Instagram and Google, with swipe navigation and full screen." } },
    ],
    flow: {
      title: { pt: "Do agendamento à entrega", en: "From booking to delivery" },
      steps: [
        { pt: "Cliente escolhe serviço, dia e hora", en: "Customer picks service, day and time" },
        { pt: "Opcional: pede a busca do veículo", en: "Optional: requests vehicle pickup" },
        { pt: "Confirmação chega por e-mail", en: "Confirmation arrives by email" },
        { pt: "Garagem avisa quando estiver pronto", en: "Garage notifies when it's ready" },
      ],
    },
    stack: [HTML_CSS_JS, "Cloudflare Pages", "Cal.com", "Google Maps", "WhatsApp"],
    images: { desktop: "/cases/estetica-com-leva-e-traz-desktop.jpg", mobile: "/cases/estetica-com-leva-e-traz-mobile.jpg" },
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
export const stackOf = (c: Case, locale: "pt" | "en") => c.stack.map((x) => (typeof x === "string" ? x : x[locale]));
