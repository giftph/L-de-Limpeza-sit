import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Serviços', href: '#servicos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Orçamento', href: '#simulador' },
    { name: 'Antes & Depois', href: '#antes-depois' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Regiões', href: '#regioes' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contato', href: '#contato' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md py-3 shadow-md border-b border-brand-dark/10'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <a
            href="#"
            id="brand-logo"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group"
          >
            <span className="text-2xl font-extrabold tracking-tighter text-brand-dark flex items-center gap-1.5">
              <span className={`w-3 h-3 rounded-full bg-brand-vibrant border-2 border-brand-dark transition-transform duration-500 group-hover:scale-125`}></span>
              L <span className="text-brand-vibrant drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]">DE</span> LIMPEZA
            </span>
          </a>

          {/* Desktop Menu */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-8 text-sm font-semibold text-brand-deep">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative py-1 hover:text-brand-dark transition-colors after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-vibrant after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/5562981784453"
              target="_blank"
              rel="noreferrer"
              id="cta-nav-button"
              className="bg-brand-dark hover:bg-brand-deep text-white px-5 py-2.5 rounded-xl btn-hover-effect transition-all flex items-center gap-2 text-sm font-bold shadow-sm"
            >
              <Phone className="w-4 h-4 text-brand-vibrant fill-brand-vibrant" />
              <span>Falar no WhatsApp</span>
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            id="menu-toggle-btn"
            className="lg:hidden p-2 rounded-lg text-brand-dark hover:bg-brand-surface transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Alternar Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              id="mobile-drawer-content"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-8">
                <div className="flex justify-between items-center border-b border-brand-surface pb-4">
                  <span className="text-xl font-extrabold tracking-tighter text-brand-dark">
                    L <span className="text-brand-vibrant">DE</span> LIMPEZA
                  </span>
                  <button
                    id="close-drawer-btn"
                    className="p-2 rounded-lg text-brand-dark hover:bg-brand-surface transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav id="mobile-nav" className="flex flex-col gap-5">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-lg font-medium text-slate-700 hover:text-brand-dark py-2 border-b border-slate-50 transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4">
                <a
                  href="https://wa.me/5562981784453"
                  target="_blank"
                  rel="noreferrer"
                  id="mobile-cta-btn"
                  className="w-full bg-brand-dark hover:bg-brand-deep text-white py-3.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all text-center"
                >
                  <MessageSquare className="w-5 h-5 text-brand-vibrant fill-brand-vibrant" />
                  <span>WhatsApp Oficial</span>
                </a>
                <p className="text-center text-xs text-slate-400">
                  Atendimento em Goiânia e região metropolitana
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
