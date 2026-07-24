import React, { useState } from 'react';
import { Building2, Truck, Wrench, Calendar, CheckCircle2, ChevronRight, X, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { servicesData } from '../data/mockData';
import { Service } from '../types';

const iconMap: Record<string, React.ComponentType<any>> = {
  Building2,
  Truck,
  Wrench,
  Calendar
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const getWhatsAppLink = (serviceTitle: string) => {
    let customText = '';
    const cleanTitle = serviceTitle.toLowerCase();
    
    if (cleanTitle.includes('comercial')) {
      customText = 'Olá! Gostaria de solicitar um orçamento para o serviço de *Limpeza Comercial* em Goiânia. Podem me passar mais informações sobre as vistorias técnicas?';
    } else if (cleanTitle.includes('mudança') || cleanTitle.includes('mudanca')) {
      customText = 'Olá! Gostaria de orçar uma *Limpeza Pré/Pós-Mudança* profunda para meu imóvel. Como podemos agendar uma vistoria técnica gratuita?';
    } else if (cleanTitle.includes('obra')) {
      customText = 'Olá! Preciso de uma *Limpeza Pós-Obra Especializada* para remover resíduos finos de construção, rejunte e poeira de gesso. Gostaria de agendar uma vistoria técnica gratuita.';
    } else if (cleanTitle.includes('evento')) {
      customText = 'Olá! Gostaria de um orçamento para *Suporte 360º para Eventos*. Preciso de equipe de limpeza e manutenção de banheiros/espaço.';
    } else {
      customText = `Olá! Gostaria de solicitar um orçamento para o serviço de *${serviceTitle}*. Podem me ajudar?`;
    }

    return `https://wa.me/5562981784453?text=${encodeURIComponent(customText)}`;
  };

  return (
    <>
      <section id="servicos" className="py-24 bg-brand-surface relative overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-dark/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-vibrant/5 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-dark font-bold tracking-widest uppercase text-xs bg-brand-dark/10 px-3 py-1 rounded-full mb-4 inline-block">
            Nossas Especialidades
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            Serviços Especializados em Limpeza Pós-Obra e Corporativa
          </h2>
          <p className="text-slate-600 mt-4 text-lg">
            A L de Limpeza oferece soluções completas para <strong>limpeza pós-obra residencial, comercial, pós-reforma, condomínios, galpões, escritórios, clínicas, escolas e ambientes de grande porte</strong> com total segurança e profissionalismo.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Wrench;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-brand-dark/5 hover:border-brand-dark/20 hover:shadow-xl hover:shadow-brand-dark/5 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 bg-brand-surface rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-dark transition-all duration-300 transform group-hover:rotate-6">
                    <IconComponent className="w-7 h-7 text-brand-dark group-hover:text-brand-vibrant transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-brand-deep leading-snug group-hover:text-brand-dark transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm line-clamp-4">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex flex-col gap-3">
                  <a
                    href={getWhatsAppLink(service.title)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-brand-surface hover:bg-brand-vibrant text-brand-deep hover:text-brand-deep font-extrabold text-xs py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp Direto</span>
                  </a>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => setSelectedService(service)}
                      className="text-xs font-bold text-brand-dark hover:text-brand-deep flex items-center gap-1 group/btn cursor-pointer"
                    >
                      <span>Mais Detalhes</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-vibrant group-hover:scale-150 transition-all"></span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Section Conversion CTA */}
        <div className="mt-16 bg-gradient-to-r from-brand-dark to-brand-deep p-8 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-extrabold text-white">
              Precisa de uma equipe de limpeza especializada em Goiânia?
            </h3>
            <p className="text-slate-300 text-sm max-w-2xl">
              Agende uma vistoria técnica sem compromisso. Avaliamos seu espaço em qualquer setor de Goiânia e região metropolitana.
            </p>
          </div>
          <a
            href="https://wa.me/5562981784453?text=Olá!%20Gostaria%20de%20agendar%20uma%20vistoria%20técnica%20gratuita%20para%20serviço%20de%20limpeza."
            target="_blank"
            rel="noreferrer"
            aria-label="Agendar vistoria técnica no WhatsApp"
            className="bg-brand-vibrant hover:bg-emerald-400 text-brand-dark font-extrabold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-brand-vibrant/20 text-sm md:text-base whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <MessageSquare className="w-5 h-5 fill-current" />
            <span>Agendar Vistoria Grátis</span>
          </a>
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedService(null)}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 md:p-10 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-brand-surface rounded-xl flex items-center justify-center shrink-0">
                  {React.createElement(iconMap[selectedService.iconName] || Wrench, {
                    className: 'w-6 h-6 text-brand-dark'
                  })}
                </div>
                <div>
                  <span className="text-brand-dark text-xs font-bold tracking-wider uppercase">L DE LIMPEZA</span>
                  <h4 className="text-2xl font-extrabold text-brand-deep leading-tight">
                    {selectedService.title}
                  </h4>
                </div>
              </div>

              {/* Body */}
              <div className="space-y-6">
                <div className="prose text-slate-600 text-sm md:text-base leading-relaxed">
                  <p>{selectedService.longDescription}</p>
                </div>

                <div>
                  <h5 className="font-bold text-brand-deep text-sm uppercase tracking-wider mb-4">
                    Principais Vantagens e Benefícios:
                  </h5>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {selectedService.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-5 h-5 text-brand-dark shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-6 py-3 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors font-semibold text-sm order-2 sm:order-1"
                >
                  Voltar
                </button>
                <a
                  href={getWhatsAppLink(selectedService.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-brand-dark hover:bg-brand-deep text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 btn-hover-effect transition-all order-1 sm:order-2"
                >
                  <MessageSquare className="w-4 h-4 text-brand-vibrant fill-brand-vibrant" />
                  <span>Solicitar Orçamento</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  </>
  );
}
