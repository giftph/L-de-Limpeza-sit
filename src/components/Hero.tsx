import React from 'react';
import { Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const watermarkLogo = new URL('../assets/images/l_de_limpeza_logo_1784651626634.jpg', import.meta.url).href;

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 20, stiffness: 100 },
    },
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-brand-deep"
    >
      {/* Background Image and Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=2070"
          alt="Serviço Profissional de Limpeza Industrial e Comercial"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/95 via-brand-deep/80 to-transparent"></div>
        {/* Decorative particles or soft glowing orbs */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-brand-vibrant/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-dark/10 rounded-full blur-3xl"></div>
      </div>

      {/* Brand Watermark */}
      <div className="absolute right-4 bottom-4 md:right-16 md:top-1/2 md:-translate-y-1/2 w-48 h-48 md:w-[440px] md:h-[440px] opacity-[0.24] pointer-events-none select-none z-10 mix-blend-screen filter contrast-125 brightness-110">
        <img
          src={watermarkLogo}
          alt="L de Limpeza Marca d'água"
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 bg-brand-vibrant/10 border border-brand-vibrant/25 backdrop-blur-md px-4 py-1.5 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-brand-vibrant animate-pulse" />
            <span className="text-brand-vibrant text-xs font-extrabold uppercase tracking-widest">
              Atendimento Premium Comercial & Residencial de Luxo
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight"
          >
            Excelência e Rigor em Limpeza{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-vibrant to-emerald-400 drop-shadow-sm">
              Comercial & Residencial de Luxo.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed max-w-2xl font-light"
          >
            Soluções completas de limpeza técnica sob medida para pós-obra, escritórios, consultórios, residências de alto padrão e eventos de grande porte em Goiânia e região. Ambientes limpos, saudáveis e impecáveis.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
          >
            <a
              href="https://wa.me/5562981784453"
              target="_blank"
              rel="noreferrer"
              id="hero-whatsapp-cta"
              className="bg-brand-dark hover:bg-brand-deep text-white px-8 py-4 rounded-xl font-bold text-lg btn-hover-effect transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-dark/20 group"
            >
              <MessageSquare className="w-5 h-5 text-brand-vibrant fill-brand-vibrant transition-transform group-hover:scale-110" />
              <span>Falar no WhatsApp</span>
            </a>
            <a
              href="#simulador"
              onClick={(e) => handleScrollTo(e, '#simulador')}
              id="hero-simulator-cta"
              className="bg-white/10 hover:bg-white/15 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg transition-all text-center flex items-center justify-center gap-2 hover:border-brand-vibrant/40"
            >
              <span>Simular Orçamento</span>
              <ArrowRight className="w-4 h-4 text-brand-vibrant" />
            </a>
          </motion.div>

          {/* Core highlights/stats banner */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-white/10"
          >
            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-extrabold text-brand-vibrant">100%</p>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Garantia de Entrega</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-extrabold text-brand-vibrant">Sob Medida</p>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Flexibilidade Total</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-extrabold text-brand-vibrant">24/7</p>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Suporte para Eventos</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-extrabold text-brand-vibrant">Goiânia</p>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Atendimento Regional</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
