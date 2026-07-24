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
    question: 'Quanto custa uma limpeza pós-obra e como solicitar um orçamento?',
    answer: 'O custo de uma limpeza pós-obra depende da metragem do imóvel (m²), do grau de sujidade e do tipo de acabamento. Realizamos vistorias presenciais ou análises técnicas por fotos/vídeos sem nenhum custo ou compromisso. Basta clicar no botão do WhatsApp para solicitar o seu orçamento sob medida.'
  },
  {
    id: '2',
    question: 'Quanto tempo leva para realizar uma limpeza pós-obra ou corporativa?',
    answer: 'A grande maioria dos projetos residenciais e comerciais de até 300m² é finalizada e entregue impecável em 1 a 2 dias úteis com nossas equipes dimensionadas. Para galpões, áreas industriais ou grandes condomínios, definimos um cronograma com datas e prazos rigorosamente cumpridos.'
  },
  {
    id: '3',
    question: 'A L de Limpeza atende residências, apartamentos e casas?',
    answer: 'Sim! Atendemos residências de alto padrão, apartamentos recém-entregues, casas e imóveis em reforma, garantindo a eliminação completa da poeira fina de obra e assepsia profunda de armários, banheiros, cozinhas e esquadrias.'
  },
  {
    id: '4',
    question: 'Vocês atendem empresas, escritórios, lojas, clínicas e escolas?',
    answer: 'Com certeza! Oferecemos serviços de limpeza comercial e corporativa para escritórios, clínicas médicas, consultórios, lojas, escolas e salões comerciais. Podemos atuar em horários flexíveis (inclusive noturno) para não interromper suas atividades de negócios.'
  },
  {
    id: '5',
    question: 'Vocês atendem condomínios, galpões e indústrias?',
    answer: 'Sim! Possuímos infraestrutura completa com varredeiras e lavadoras de alta pressão para atender condomínios residenciais e comerciais, galpões industriais, lajes corporativas e instalações de grande porte com equipe totalmente treinada e equipada com EPIs.'
  },
  {
    id: '6',
    question: 'Como é feita a remoção de poeira fina, cimento, rejunte, tinta e cola?',
    answer: 'Utilizamos produtos de assepsia e desincrustantes profissionais biodegradáveis específicos para cada material, associados a técnicas de raspagem segura e aspiração HEPA. Isso garante a remoção pesada de resíduos de construção sem arranhar vidros, metais, espelhos ou porcelanatos.'
  },
  {
    id: '7',
    question: 'A L de Limpeza fornece todos os produtos e equipamentos profissionais?',
    answer: 'Sim! Nossa equipe chega ao local com 100% da infraestrutura necessária: enceradeiras industriais, extratoras de alta potência, aspiradores de pós finos, lavadoras de alta pressão, escadas, insumos e produtos regulamentados.'
  },
  {
    id: '8',
    question: 'Quais cidades e regiões são atendidas pela empresa?',
    answer: 'Atendemos ampla região geográfica incluindo Goiânia, Aparecida de Goiânia, Anápolis, Brasília, Senador Canedo e demais cidades vizinhas conforme a necessidade do cliente.'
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
