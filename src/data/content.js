export const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Processo", href: "#processo" },
  { label: "Stack", href: "#stack" },
  { label: "Contato", href: "#contato" },
];

export const profiles = {
  frontend: {
    label: "Frontend",
    dot: "monday",
    title: "Frontend com atenção a produto",
    count: "12",
    caption: "interfaces publicadas",
    availability: "Freela",
    focus: ["52", "31", "17"],
    bars: ["38%", "28%", "20%", "14%"],
  },
  design: {
    label: "UI Design",
    dot: "trello",
    title: "UI limpa para páginas que convertem",
    count: "08",
    caption: "layouts e protótipos",
    availability: "Design",
    focus: ["61", "24", "15"],
    bars: ["50%", "24%", "14%", "12%"],
  },
  automation: {
    label: "Automação",
    dot: "clickup",
    title: "Automações para reduzir trabalho manual",
    count: "06",
    caption: "fluxos integrados",
    availability: "API",
    focus: ["28", "39", "33"],
    bars: ["24%", "31%", "30%", "15%"],
  },
  product: {
    label: "Produto",
    dot: "asana",
    title: "Produto com clareza de entrega",
    count: "10",
    caption: "features planejadas",
    availability: "Produto",
    focus: ["44", "34", "22"],
    bars: ["34%", "30%", "18%", "18%"],
  },
};

export const workRows = [
  ["Dashboard operacional", "Alto", "React", "Publicado"],
  ["Landing page SaaS", "Médio", "UI", "Em revisão"],
  ["Portal do cliente", "Alto", "API", "Protótipo"],
  ["Automação de relatórios", "Baixo", "Node", "Planejado"],
];

export const miniFeatures = [
  {
    icon: "blue",
    title: "Sobre com contexto",
    text: "Apresentação direta sobre sua forma de pensar, construir e colaborar.",
  },
  {
    icon: "pink",
    title: "Projetos com clareza",
    text: "Cards objetivos para mostrar problema, stack, estado e impacto.",
  },
  {
    icon: "yellow",
    title: "Contato sem atrito",
    text: "Chamadas visíveis para transformar visita em conversa real.",
  },
];

export const projects = {
  ops: {
    tab: "Dashboard",
    type: "Dashboard operacional",
    name: "Operations Hub",
    impact: "+42%",
    impactCopy: "mais velocidade para acompanhar decisões.",
    stack: "React",
    stackCopy: "componentes, filtros e visualização de dados.",
    status: "Publicado",
    statusCopy: "pronto para apresentação e evolução.",
  },
  portal: {
    tab: "Portal",
    type: "Área logada",
    name: "Client Portal",
    impact: "-35%",
    impactCopy: "menos troca manual de mensagens.",
    stack: "TypeScript",
    stackCopy: "rotas, estados vazios e tabelas responsivas.",
    status: "Protótipo",
    statusCopy: "fluxo navegável para validação com usuários.",
  },
  flow: {
    tab: "Automação",
    type: "Integração de dados",
    name: "Flow Engine",
    impact: "8h",
    impactCopy: "economizadas por semana em tarefas repetitivas.",
    stack: "Node.js",
    stackCopy: "webhooks, APIs e notificações automatizadas.",
    status: "Em evolução",
    statusCopy: "base pronta para novas integrações.",
  },
};

export const stack = [
  "React",
  "TypeScript",
  "HTML/CSS",
  "Node.js",
  "Figma",
  "SQL",
  "APIs REST",
  "Design Systems",
];
