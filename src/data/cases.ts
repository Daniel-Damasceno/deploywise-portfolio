import { WHATSAPP_URL } from "@/lib/constants";

export interface CaseStudy {
  id: string;
  metric: string;
  title: string;
  description: string;
  /** Path relative to /public — used as a browser-mockup preview in the portfolio card */
  preview?: string;
  href?: string;
  comingSoon?: boolean;
  /** Optional call to action shown in place of "Em breve" */
  cta?: { label: string; href: string };
}

export const cases: CaseStudy[] = [
  {
    id: "dr-jose-carlos",
    metric: "40+ Anos de Experiência",
    title: "Dr. José Carlos Paes Leme",
    description: "Presença digital construída do zero para um cirurgião vascular de referência.",
    preview: "/images/cases/dr-jose-carlos-preview.png",
    href: "/portfolio/dr-jose-carlos",
  },
  {
    id: "automacao-fiscal",
    metric: "Programa Piloto",
    title: "Automação para Escritórios de Contabilidade",
    description:
      "Cobrança de documentos e avisos de vencimento pelo WhatsApp, para reduzir a carga operacional da equipe. Estamos selecionando escritórios de Manaus para o piloto, com condições de fundador.",
    comingSoon: true,
    cta: { label: "Quero participar do piloto", href: WHATSAPP_URL },
  },
];
