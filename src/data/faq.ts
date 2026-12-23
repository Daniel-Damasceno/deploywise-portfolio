export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "tempo-entrega",
    question: "Qual o tempo médio de entrega?",
    answer: "Projetos institucionais levam de 4 a 6 semanas. Sistemas complexos dependem do escopo, mas trabalhamos com ciclos de entrega (sprints) quinzenais.",
  },
  {
    id: "manutencao",
    question: "Vocês trabalham com manutenção?",
    answer: "Sim. Oferecemos planos mensais de manutenção e suporte, com prazos de resposta combinados em contrato e evolução contínua do produto para acompanhar as demandas do seu negócio.",
  },
  {
    id: "suporte",
    question: "Como funciona o suporte pós-lançamento?",
    answer: "Depois do lançamento acompanhamos o funcionamento, corrigimos problemas com prioridade e enviamos relatórios mensais de desempenho, para que a solução cresça com estabilidade.",
  },
  {
    id: "investimento",
    question: "Como funciona o investimento?",
    answer: "Nossos projetos têm uma implantação única e, para quem quer manter e evoluir a solução, uma mensalidade com suporte, ajustes e melhorias. Os valores são definidos após uma conversa rápida sobre a sua rotina, sem compromisso.",
  },
];
