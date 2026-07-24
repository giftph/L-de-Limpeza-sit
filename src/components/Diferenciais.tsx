import React from 'react';
import { UserCheck, ShieldCheck, Sparkles, Clock, Wrench, Search, ThumbsUp, Layers } from 'lucide-react';
import { motion } from 'motion/react';

export default function Diferenciais() {
  const diferenciaisList = [
    {
      icon: UserCheck,
      title: 'Equipe Altamente Treinada',
      description: 'Profissionais capacitados, uniformizados e com identificação, preparados para atuar com total postura corporativa e discrição.'
    },
    {
      icon: Wrench,
      title: 'Equipamentos Profissionais',
      description: 'Utilizamos maquinário industrial moderno (extratoras de alta sucção, enceradeiras, aspiradores HEPA e lavadoras de alta pressão).'
    },
    {
      icon: Sparkles,
      title: 'Produtos de Alta Qualidade',
      description: 'Insumos de assepsia e desincrustação biodegradáveis de nível profissional, formulados para remover sujeira pesada sem danificar materiais.'
    },
    {
      icon: Clock,
      title: 'Atendimento Ágil e Prazos Rígidos',
      description: 'Avaliamos sua necessidade rapidamente e garantimos cumprimento rigoroso dos prazos acordados para entrega das chaves ou liberação do espaço.'
    },
    {
      icon: Search,
      title: 'Limpeza Detalhada e Minuciosa',
      description: 'Remoção técnica pesada de poeira fina, névoa de gesso, resíduos de cimento, rejunte, restos de tinta, cola e argamassa de cada canto.'
    },
    {
      icon: ShieldCheck,
      title: 'Segurança em Toda a Execução',
      description: 'Uso completo de EPIs, supervisão presencial contínua e garantia de entrega com vistoria de qualidade antes da liberação do ambiente.'
    }
  ];

  return (
    <section id="diferenciais" className="py-20 bg-white relative overflow-hidden border-t border-slate-100">
      {/* Soft Background Accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-vibrant/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-brand-dark/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-surface text-brand-dark px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-brand-dark/10">
            <ThumbsUp className="w-4 h-4 text-brand-vibrant" />
            <span>Por Que Escolher a L de Limpeza</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            Padrão de Excelência em Cada Detalhe
          </h2>
          <p className="text-slate-600 mt-4 text-base md:text-lg">
            Unimos equipe especializada, métodos comprovados e rigor técnico para entregar resultados superiores em limpezas pós-obra, comerciais, residenciais e industriais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {diferenciaisList.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-slate-50/80 p-8 rounded-3xl border border-slate-200/80 hover:bg-white hover:border-brand-vibrant/40 hover:shadow-xl hover:shadow-brand-dark/5 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-slate-100 group-hover:bg-brand-dark group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6 text-brand-dark group-hover:text-brand-vibrant transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-extrabold text-brand-deep mb-3 group-hover:text-brand-dark transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs font-bold text-brand-dark">
                  <Layers className="w-3.5 h-3.5 text-brand-vibrant" />
                  <span>Garantia de Qualidade</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Highlight Banner */}
        <div className="mt-16 bg-brand-surface border border-brand-dark/10 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-extrabold text-brand-deep">
              Remoção Técnica de Poeira Fina, Cimento, Rejunte, Tinta e Cola
            </h3>
            <p className="text-slate-600 text-sm max-w-2xl">
              Equipes capacitadas para lidar com sujeira pesada de obras e reformas sem danificar vidros, metais, espelhos e porcelanatos.
            </p>
          </div>
          <a
            href="https://wa.me/5562981784453?text=Olá!%20Gostaria%20de%20falar%20com%20um%20especialista%20em%20limpeza%20pós-obra."
            target="_blank"
            rel="noreferrer"
            className="bg-brand-dark hover:bg-brand-deep text-white font-bold px-7 py-3.5 rounded-xl text-sm whitespace-nowrap shrink-0 transition-all shadow-md hover:shadow-brand-dark/20 flex items-center gap-2"
          >
            <span>Falar com um Especialista</span>
          </a>
        </div>
      </div>
    </section>
  );
}
