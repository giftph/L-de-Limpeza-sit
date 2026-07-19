import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { testimonialsData } from '../data/mockData';

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-brand-deep text-white relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-brand-vibrant/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-dark/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-vibrant font-extrabold tracking-widest uppercase text-xs bg-brand-vibrant/15 px-3 py-1 rounded-full inline-block">
            Depoimentos & Feedback
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            A Confiança de Quem Constrói o Futuro
          </h2>
          <p className="text-slate-300 text-base md:text-lg">
            A satisfação dos nossos parceiros corporativos e construtoras é o nosso maior selo de recomendação técnica.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm hover:border-brand-vibrant/30 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between group relative"
            >
              {/* Quote Mark */}
              <div className="absolute -top-4 -right-2 text-white/5 group-hover:text-brand-vibrant/10 transition-colors pointer-events-none">
                <Quote className="w-24 h-24 stroke-1 fill-white/5" />
              </div>

              <div>
                {/* Stars */}
                <div className="flex gap-1 text-brand-vibrant mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-brand-vibrant stroke-none" />
                  ))}
                </div>

                {/* Body Text */}
                <p className="text-slate-200 mb-8 italic leading-relaxed text-sm md:text-base relative z-10 font-light">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                <div>
                  <p className="font-bold text-white text-base group-hover:text-brand-vibrant transition-colors">
                    {testimonial.name}
                  </p>
                  <p className="text-brand-vibrant text-xs font-semibold mt-0.5">
                    {testimonial.role} — <span className="text-slate-400 font-normal">{testimonial.company}</span>
                  </p>
                </div>
                <div className="w-10 h-10 bg-brand-vibrant/10 rounded-xl flex items-center justify-center shrink-0">
                  <Quote className="w-4 h-4 text-brand-vibrant" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand stats slider spacer / mini banner */}
        <div className="mt-20 border-t border-white/10 pt-12 flex flex-col sm:flex-row flex-wrap justify-center items-center gap-8 md:gap-16 text-center text-slate-300">
          <div className="space-y-1">
            <span className="text-3xl font-extrabold text-white block">150+</span>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">Obras Entregues</span>
          </div>
          <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-16">
            <span className="text-3xl font-extrabold text-white block">120k m²</span>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">Área Total Higienizada</span>
          </div>
          <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-16">
            <span className="text-3xl font-extrabold text-white block">4.9/5</span>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">Avaliação no Google</span>
          </div>
        </div>

      </div>
    </section>
  );
}
