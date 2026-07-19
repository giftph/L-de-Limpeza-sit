import React from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-deep text-white/95 border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-brand-vibrant/5 rounded-full blur-3xl -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          
          {/* Logo & Slogan Column */}
          <div className="md:col-span-5 space-y-4">
            <span className="text-2xl font-extrabold tracking-tighter text-white flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-vibrant"></span>
              L <span className="text-brand-vibrant">DE</span> LIMPEZA
            </span>
            <p className="text-slate-300 text-sm max-w-sm leading-relaxed">
              Soluções técnicas completas em higienização pós-obra, manutenção industrial, predial e suporte 360º de assepsia para eventos. Atendimento especializado em Goiânia e região.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="font-bold text-xs uppercase tracking-wider text-brand-vibrant">Atalhos</h5>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href="#servicos" className="hover:text-white hover:underline transition-all">Nossos Serviços</a>
              </li>
              <li>
                <a href="#simulador" className="hover:text-white hover:underline transition-all">Montar Orçamento</a>
              </li>
              <li>
                <a href="#antes-depois" className="hover:text-white hover:underline transition-all">Antes & Depois</a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white hover:underline transition-all">Nossos Casos</a>
              </li>
            </ul>
          </div>

          {/* Quality Credentials Column */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="font-bold text-xs uppercase tracking-wider text-brand-vibrant">Segurança & Qualidade</h5>
            <p className="text-slate-300 text-sm leading-relaxed">
              Processos em conformidade com as diretrizes da ANVISA. Colaboradores segurados, portando todos os EPIs exigidos por lei.
            </p>
            <div className="flex items-center gap-2 text-xs text-brand-vibrant font-semibold uppercase tracking-wider bg-white/5 px-3 py-2 rounded-xl border border-white/10 w-fit">
              <Sparkles className="w-4 h-4 text-brand-vibrant animate-pulse" />
              <span>Qualidade 100% Homologada</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400 text-xs">
          <div>
            <p>&copy; {currentYear} L de Limpeza. Todos os direitos reservados.</p>
            <p className="mt-1 text-[10px] text-slate-500">Desenvolvido com excelência e rigor em Goiânia - GO.</p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Termos de Serviço</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            
            {/* Scroll back to top */}
            <button
              onClick={handleScrollToTop}
              className="w-10 h-10 bg-white/10 hover:bg-brand-vibrant hover:text-brand-deep rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md"
              aria-label="Voltar para o topo"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
