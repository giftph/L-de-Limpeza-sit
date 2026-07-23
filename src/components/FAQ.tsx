import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: '1',
    question: 'Como funciona a vistoria técnica e orçamento?',
    answer: 'Nossa equipe realiza uma vistoria técnica rápida (presencial ou via foto/vídeo detalhado) para avaliar a metragem, tipo de piso e sujidade. Com base nisso, enviamos um orçamento sob medida sem qualquer custo ou compromisso.'
  },
  {
    id: '2',
    question: 'O que está incluso no serviço de Limpeza Pós-Obra?',
    answer: 'A limpeza pós-obra inclui a remoção técnica minuciosa de resíduos finos de construção, névoa de gesso, respingos de tinta acrílica/esmalte, rejunte, marcas de silicone em esquadrias, vidros e polimento inicial de pisos.'
  },
  {
    id: '3',
    question: 'A L de Limpeza fornece todos os produtos e equipamentos?',
    answer: 'Sim! Levamos toda a infraestrutura necessária: enceradeiras industriais, aspiradores de pó de alta potência, extratoras, lavadoras de alta pressão e produtos biodegradáveis específicos para cada superfície.'
  },
  {
    id: '4',
    question: 'Vocês realizam limpeza comercial fora do horário de expediente?',
    answer: 'Sim. Oferecemos cronogramas flexíveis (período noturno, madrugadas ou finais de semana) para que sua rotina de negócios em escritórios, clínicas e consultórios não seja interrompida.'
  },
  {
    id: '5',
    question: 'Qual é o prazo médio de execução dos serviços?',
    answer: 'A maioria dos serviços em imóveis residenciais ou comerciais de até 300m² é concluída em 1 a 2 dias com equipes dimensionadas. Para áreas maiores ou eventos, alocamos equipes reforçadas.'
  },
  {
    id: '6',
    question: 'Como faço para agendar meu atendimento?',
    answer: 'Basta clicar no botão do WhatsApp ou preencher nosso formulário online. Respondemos rapidamente com opções de datas para vistoria ou atendimento imediato.'
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('1');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 border-t border-slate-200/60 relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-vibrant/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-dark/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-brand-vibrant/15 text-brand-dark px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-brand-vibrant/20">
            <HelpCircle className="w-4 h-4 text-brand-vibrant" />
            <span>Tire Suas Dúvidas</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark tracking-tight mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            Confira as principais respostas sobre nossos processos de limpeza técnica pós-obra, comercial, pré-mudança e eventos em Goiânia.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-brand-vibrant/40 shadow-lg shadow-brand-dark/5 ring-1 ring-brand-vibrant/20'
                    : 'border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-slate-800 text-base md:text-lg leading-snug">
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'bg-brand-vibrant/20 text-brand-dark rotate-180' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-slate-600 border-t border-slate-100 text-sm md:text-base leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* CTA Banner inside FAQ */}
        <div className="mt-12 bg-gradient-to-r from-brand-dark to-brand-deep rounded-2xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-brand-vibrant" />
              Ainda tem alguma dúvida específica?
            </h3>
            <p className="text-slate-300 text-sm">
              Fale diretamente com nossa equipe técnica para atendimento imediato.
            </p>
          </div>
          <a
            href="https://wa.me/5562981784453?text=Olá!%20Tenho%20uma%20dúvida%20sobre%20os%20serviços%20de%20limpeza."
            target="_blank"
            rel="noreferrer"
            className="bg-brand-vibrant hover:bg-emerald-400 text-brand-dark font-bold px-6 py-3 rounded-xl transition-all shadow-md text-sm whitespace-nowrap flex-shrink-0"
          >
            Falar com Atendente
          </a>
        </div>
      </div>
    </section>
  );
}
