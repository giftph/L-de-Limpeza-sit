import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData } from '../data/mockData';
import { Project } from '../types';
import { MapPin, Clock, X, Sparkles, MessageSquare } from 'lucide-react';

export default function Portfolio() {
  const [filter, setFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.category === filter);

  const filterButtons = [
    { id: 'all', label: 'Todos os Projetos' },
    { id: 'pos-obra', label: 'Pós-Construção' },
    { id: 'comercial', label: 'Limpeza Comercial' },
    { id: 'eventos', label: 'Eventos / Corporativo' }
  ];

  const getWhatsAppProjectLink = (projectTitle: string) => {
    const text = `Olá! Vi o projeto *${projectTitle}* no seu portfólio. Gostaria de solicitar um orçamento para um serviço semelhante. Podem me ajudar?`;
    return `https://wa.me/5562981784453?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="portfolio" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-surface/20 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="text-brand-dark font-bold tracking-widest uppercase text-xs bg-brand-dark/10 px-3 py-1 rounded-full inline-block">
              Nosso Portfólio
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
              Projetos de Limpeza Realizados em Goiânia
            </h2>
            <p className="text-slate-600 text-base md:text-lg">
              Confira os resultados reais de limpezas pós-obra, comerciais e residenciais executadas com rigor e pontualidade em Goiânia e região metropolitana.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto overflow-x-auto pb-2 scrollbar-none">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id)}
                className={`px-5 py-2.5 rounded-full font-bold text-xs transition-all whitespace-nowrap cursor-pointer ${
                  filter === btn.id
                    ? 'bg-brand-dark text-white shadow-md shadow-brand-dark/15'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-brand-deep'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className="group relative overflow-hidden rounded-3xl h-[420px] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-100"
              >
                {/* Background Image */}
                <img
                  src={project.imageUrl}
                  alt={`Projeto de Limpeza em Goiânia - ${project.title}`}
                  width="800"
                  height="600"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Ambient dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/95 via-brand-deep/45 to-transparent z-10 transition-colors group-hover:via-brand-deep/55"></div>

                {/* Project Metadata Overlays */}
                <div className="absolute top-4 right-4 z-20 flex gap-2">
                  <span className="bg-brand-vibrant/95 text-brand-deep text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Footer Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white flex flex-col justify-end">
                  <span className="text-[10px] text-brand-vibrant uppercase font-extrabold tracking-widest mb-1.5 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    Entrega de Qualidade
                  </span>
                  <h4 className="text-xl font-bold tracking-tight mb-2 leading-snug group-hover:text-brand-vibrant transition-colors">
                    {project.title}
                  </h4>
                  
                  {/* Subtle info rows */}
                  <div className="flex gap-4 text-xs text-slate-300 border-t border-white/10 pt-3 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.area}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{project.duration}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Social Proof Stats Banner */}
        <div className="mt-16 bg-slate-900 rounded-3xl p-8 text-white border border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center shadow-2xl">
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-extrabold text-brand-vibrant">+5 Anos</p>
            <p className="text-xs text-slate-300 font-medium">De Excelência em Goiânia</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-extrabold text-brand-vibrant">+350</p>
            <p className="text-xs text-slate-300 font-medium">Obras & Ambientes Entregues</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-extrabold text-brand-vibrant">+120.000m²</p>
            <p className="text-xs text-slate-300 font-medium">De Área Higienizada</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-extrabold text-brand-vibrant">100%</p>
            <p className="text-xs text-slate-300 font-medium">Garantia de Satisfação</p>
          </div>
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all z-30 shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Photo Frame */}
              <div className="md:w-1/2 relative min-h-[250px] md:min-h-full bg-slate-900 shrink-0">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="bg-brand-vibrant text-brand-deep text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full mb-2 inline-block">
                    {selectedProject.categoryLabel}
                  </span>
                  <h4 className="text-xl font-bold tracking-tight">{selectedProject.title}</h4>
                </div>
              </div>

              {/* Right Side: Details Pane */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-[85vh]">
                <div className="space-y-6">
                  <div>
                    <h5 className="font-extrabold text-brand-deep text-xs uppercase tracking-wider mb-2">Resumo do Caso</h5>
                    <p className="text-slate-600 text-sm leading-relaxed">{selectedProject.description}</p>
                  </div>

                  {/* Highlights metrics */}
                  <div className="grid grid-cols-2 gap-4 bg-brand-surface/40 p-4 rounded-2xl border border-brand-dark/10">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-extrabold block">Área Coberta</span>
                      <span className="text-base font-bold text-brand-deep">{selectedProject.area}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-extrabold block">Tempo Estimado</span>
                      <span className="text-base font-bold text-brand-deep">{selectedProject.duration}</span>
                    </div>
                  </div>

                  {/* Highlights Checklist */}
                  <div>
                    <h5 className="font-extrabold text-brand-deep text-xs uppercase tracking-wider mb-3">Principais Desafios Atendidos:</h5>
                    <ul className="space-y-2">
                      {selectedProject.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-dark shrink-0 mt-1.5"></span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex gap-2">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors font-semibold text-xs"
                  >
                    Voltar
                  </button>
                  <a
                    href={getWhatsAppProjectLink(selectedProject.title)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-brand-dark hover:bg-brand-deep text-white py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 btn-hover-effect transition-all"
                  >
                    <MessageSquare className="w-4 h-4 text-brand-vibrant fill-brand-vibrant" />
                    <span>Quero Igual para Mim</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
