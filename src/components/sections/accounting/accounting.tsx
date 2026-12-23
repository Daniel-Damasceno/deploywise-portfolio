"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { FileText, BellRing, ShieldCheck, MessageCircle, ArrowUpRight } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { RadialGlow } from "@/components/visuals/background-elements";
import { WHATSAPP_URL } from "@/lib/constants";

interface AccountingProps {
  className?: string;
}

const benefits = [
  {
    icon: FileText,
    title: "Documentos sem correria",
    description:
      "Seus clientes recebem a cobrança de notas e documentos pelo WhatsApp, no prazo certo, e enviam sem precisar ligar para o escritório.",
  },
  {
    icon: BellRing,
    title: "Avisos de vencimento",
    description:
      "Lembretes automáticos de guias e obrigações, para sua equipe parar de fazer essa conferência manual todo mês.",
  },
  {
    icon: ShieldCheck,
    title: "Preparação para a reforma tributária",
    description:
      "Mais obrigações acessórias significam mais informação para coletar. Organize esse fluxo antes que ele sobrecarregue a equipe.",
  },
];

export function Accounting({ className }: AccountingProps) {
  return (
    <SectionWrapper
      id="contabilidade"
      ariaLabelledBy="accounting-heading"
      className={cn("border-b border-border/50", className)}
    >
      <RadialGlow color="primary" size="lg" className="-top-[10%] -left-[10%] opacity-15" />

      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-mono text-primary mb-4 uppercase tracking-[0.2em] font-bold">
          PARA ESCRITÓRIOS DE CONTABILIDADE
        </p>
        <h2 id="accounting-heading" className="text-3xl md:text-5xl font-display font-bold">
          Menos tempo cobrando documento,{" "}
          <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            mais tempo contabilizando.
          </span>
        </h2>
        <p className="text-muted-foreground mt-6 leading-relaxed">
          Automação de WhatsApp feita sob medida para a rotina do seu escritório em Manaus, com
          atenção às particularidades de quem atende clientes da Zona Franca.
        </p>
      </div>

      <motion.div
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {benefits.map((benefit) => (
          <motion.div
            key={benefit.title}
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="rounded-xl border border-border/50 bg-background/40 backdrop-blur-md p-6 sm:p-8"
          >
            <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-6">
              <benefit.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-4">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-sm bg-primary text-white font-medium hover:bg-primary/90 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Quero participar do piloto
          <ArrowUpRight className="w-4 h-4" />
        </a>
        <p className="text-xs font-mono text-muted-foreground">
          Vagas limitadas para escritórios de Manaus, com condições de fundador.
        </p>
      </div>
    </SectionWrapper>
  );
}
