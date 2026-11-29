/**
 * Todo o texto do site mora aqui.
 * Para mudar um título, serviço, projeto ou pergunta, edite este arquivo —
 * os componentes só cuidam do visual.
 *
 * Itens marcados com `TODO` dependem de informação real da Akiral.
 */

export const site = {
  name: "Akiral",
  url: "https://akiral.com",
  description:
    "A Akiral projeta, constrói e mantém agentes de IA e automações sob medida, conectados aos sistemas que sua empresa já usa.",

  // Agendamento: WhatsApp da Akiral, com mensagem já preenchida.
  whatsapp: "5551998841412",
  whatsappDisplay: "+55 51 99884-1412",
  bookingUrl:
    "https://wa.me/5551998841412?text=" +
    encodeURIComponent("Olá! Vim pelo site da Akiral e quero agendar um diagnóstico."),
  // TODO: confirmar e-mail de contato
  email: "contato@akiral.com",

  nav: [
    { label: "Serviços", href: "#servicos" },
    { label: "Como trabalhamos", href: "#processo" },
    { label: "Projetos", href: "#projetos" },
    { label: "Dúvidas", href: "#duvidas" },
  ],

  hero: {
    eyebrow: "Infraestrutura de IA para empresas",
    titleStart: "IA que trabalha ",
    titleAccent: "dentro",
    titleEnd: " da sua operação.",
    lede: "Projetamos, construímos e mantemos agentes de IA e automações sob medida, conectados aos sistemas que sua empresa já usa.",
    primaryCta: "Agendar diagnóstico",
    secondaryCta: "Como trabalhamos",
  },

  // Exemplo ilustrativo exibido na capa — não é dado de cliente.
  agentLog: {
    title: "agente · atendimento",
    status: "em execução",
    note: "// exemplo ilustrativo de fluxo",
    lines: [
      { time: "09:41:02", tag: "lead", text: "nova mensagem via WhatsApp" },
      { time: "09:41:03", tag: "agente", text: "qualifica: orçamento, prazo, região" },
      { time: "09:41:05", tag: "crm", text: "cria oportunidade · etapa 2" },
      { time: "09:41:06", tag: "agenda", text: "propõe 3 horários ao cliente" },
      { time: "09:42:18", tag: "ok", text: "reunião confirmada · time avisado" },
    ],
  },

  services: {
    label: "01 — Serviços",
    title: "Três formas de colocar IA para trabalhar.",
    items: [
      {
        kicker: "Agentes",
        title: "Agentes de atendimento e vendas",
        text: "Respondem, qualificam e agendam no WhatsApp, site e e-mail, com passagem para humanos quando precisa.",
        bullets: ["Qualificação de leads", "Agendamento automático", "Integração com CRM"],
      },
      {
        kicker: "Automação",
        title: "Automação de processos",
        text: "Fluxos que tiram do time o trabalho repetitivo: cadastros, cobranças, relatórios e integrações.",
        bullets: ["Back-office e financeiro", "Relatórios automáticos", "Integração entre sistemas"],
      },
      {
        kicker: "Software",
        title: "Sistemas sob medida",
        text: "Plataformas, painéis e marketplaces construídos para o seu modelo de negócio, com IA onde faz diferença.",
        bullets: ["Marketplaces e portais", "Painéis de gestão", "Produtos com IA"],
      },
    ],
  },

  process: {
    label: "02 — Processo",
    title: "Do diagnóstico à operação, sem enrolação.",
    steps: [
      {
        title: "Diagnóstico",
        text: "Uma conversa para mapear seus processos e apontar onde a IA gera retorno de verdade e onde não vale a pena.",
      },
      {
        title: "Construção",
        text: "Desenvolvemos e integramos a solução em ciclos curtos, com você validando cada entrega.",
      },
      {
        title: "Operação",
        text: "Colocamos em produção, medimos o resultado e seguimos ajustando. A solução continua com a gente.",
      },
    ],
  },

  projects: {
    label: "03 — Projetos",
    title: "O que já colocamos no ar.",
    // Case em destaque: aparece grande, acima dos demais.
    featured: {
      name: "Discaaí",
      kind: "Produto SaaS · Vendas por telefone",
      market: "Brasil",
      text: "Plataforma para times de vendas que vivem de ligação. Importa a planilha de contatos, organiza uma fila inteligente, liga e manda WhatsApp em um clique e mostra num painel quanto cada ligação trouxe de receita.",
      highlights: ["Fila inteligente de ligações", "WhatsApp em um clique", "Importação de planilhas", "Painel de receita"],
      url: "https://discaai.arthur-renck3x.workers.dev/",
      image: "/cases/discaai.jpg",
    },
    // Demais cases, exibidos em grade abaixo do destaque.
    // Exemplo: { name: "Projeto", kind: "Marketplace", text: "O que foi feito.", url: "https://..." }
    items: [] as { name: string; kind: string; text: string; url: string }[],
    // Cartão tracejado exibido enquanto não houver mais cases confirmados.
    placeholder: {
      kind: "A confirmar",
      title: "Espaço para o próximo case",
      text: "Entra aqui assim que os próximos projetos forem confirmados.",
    },
  },

  faq: {
    label: "04 — Dúvidas",
    title: "Perguntas frequentes.",
    items: [
      {
        q: "Preciso trocar os sistemas que já uso?",
        a: "Não. A gente conecta os agentes e automações às ferramentas que sua empresa já tem — WhatsApp, CRM, ERP, planilhas — e só sugere trocar algo quando faz sentido de verdade.",
      },
      {
        q: "O agente de IA substitui meu time?",
        a: "Ele tira do time o trabalho repetitivo: responder as mesmas perguntas, copiar dados, montar relatórios. Situações que pedem julgamento continuam com pessoas, e o agente passa a conversa para elas.",
      },
      {
        q: "Como funciona o diagnóstico?",
        a: "É uma chamada online e sem custo. Você conta como funciona a rotina, a gente aponta onde a IA dá retorno e você sai com um plano, mesmo que não feche com a gente.",
      },
      {
        q: "O que acontece depois que a solução vai para o ar?",
        a: "Seguimos acompanhando: monitoramos, medimos o resultado e fazemos os ajustes necessários. A gente não entrega e some.",
      },
    ],
  },

  finalCta: {
    titleStart: "Vamos achar onde a IA ",
    titleAccent: "paga a conta",
    titleEnd: " na sua empresa.",
    cta: "Agendar diagnóstico",
    meta: [
      { label: "Agendamento", value: "Pelo WhatsApp" },
      { label: "Formato", value: "Chamada online" },
      { label: "Duração", value: "30 minutos" },
      { label: "Custo", value: "Sem custo" },
    ],
  },
} as const;
