export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    id: "briefing",
    title: "Briefing",
    description: "Entendemos seu negócio e metas reais.",
  },
  {
    id: "prototipo",
    title: "Protótipo",
    description: "Arquitetura visual e funcional detalhada.",
  },
  {
    id: "dev-qa",
    title: "Dev & QA",
    description: "Desenvolvimento com revisão e testes a cada entrega.",
  },
  {
    id: "lancamento",
    title: "Lançamento",
    description: "Publicação otimizada e acompanhamento depois do lançamento.",
  },
];
