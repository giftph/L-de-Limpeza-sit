import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = `https://wa.me/5562981784453?text=${encodeURIComponent(
    'Olá! Gostaria de agendar um orçamento para serviço de limpeza com a L de Limpeza.'
  )}`;

  return (
    <div id="whatsapp-float-container" className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 select-none">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="bg-slate-900 text-white text-xs py-2.5 px-3.5 rounded-xl shadow-xl border border-slate-700/60 flex items-center gap-2 max-w-[220px] relative"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <span className="font-medium leading-tight">Agende seu orçamento rápido pelo WhatsApp!</span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-white transition-colors p-0.5 ml-1"
              aria-label="Fechar aviso"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="absolute -bottom-1.5 right-5 w-3 h-3 bg-slate-900 border-r border-b border-slate-700/60 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <a
        id="whatsapp-floating-button"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Agendamento rápido no WhatsApp"
        className="group relative bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center ring-4 ring-emerald-500/30"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white"></span>
        </span>
        <MessageCircle className="w-7 h-7 fill-white text-emerald-500 group-hover:rotate-12 transition-transform duration-300" />
      </a>
    </div>
  );
}
