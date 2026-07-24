import React, { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Tipo de Serviço');
  const [message, setMessage] = useState('');
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const getWhatsAppLink = () => {
    const formattedText = `Olá, L de Limpeza!\n\n` +
      `Gostaria de agendar um orçamento com as seguintes informações:\n` +
      `*Nome:* ${name}\n` +
      `*E-mail:* ${email}\n` +
      `*Telefone:* ${phone}\n` +
      `*Serviço:* ${serviceType}\n` +
      `*Detalhes do Projeto:* ${message || 'Não especificado'}\n\n` +
      `Fico no aguardo de um retorno!`;
    return `https://wa.me/5562981784453?text=${encodeURIComponent(formattedText)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (serviceType === 'Tipo de Serviço') {
      setError('Por favor, selecione um tipo de serviço válido.');
      return;
    }
    setError('');
    setIsSubmitted(true);
  };

  return (
    <section id="contato" className="bg-brand-surface py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-vibrant/5 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center max-w-6xl mx-auto">
          
          {/* Form Side (7 columns) */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-brand-dark/5 border border-brand-dark/5 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div>
                    <h4 className="text-2xl md:text-3xl font-extrabold text-brand-deep">
                      Solicite seu Orçamento Técnico
                    </h4>
                    <p className="text-slate-500 text-sm mt-2">
                      Preencha o formulário e nossa equipe técnica retornará com uma proposta detalhada em até 24h.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                      <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex items-center gap-2.5 text-xs font-semibold">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700">Seu Nome:</label>
                        <input
                          type="text"
                          placeholder="Ex: João da Silva"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark outline-none transition-all text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700">E-mail de Contato:</label>
                        <input
                          type="email"
                          placeholder="Ex: contato@empresa.com"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark outline-none transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700">WhatsApp / Celular:</label>
                        <input
                          type="tel"
                          placeholder="Ex: (62) 98178-4453"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark outline-none transition-all text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700">Serviço Pretendido:</label>
                        <select
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark outline-none transition-all bg-white text-sm cursor-pointer"
                        >
                          <option disabled value="Tipo de Serviço">Tipo de Serviço</option>
                          <option value="Limpeza Pós-Obra Residencial e Comercial">Limpeza Pós-Obra Residencial/Comercial</option>
                          <option value="Limpeza Pós-Obra Industrial e Galpões">Limpeza Pós-Obra Industrial/Galpões</option>
                          <option value="Limpeza Pós-Reforma e Adequações">Limpeza Pós-Reforma</option>
                          <option value="Limpeza Corporativa, Escritórios e Clínicas">Limpeza Corporativa / Escritórios</option>
                          <option value="Limpeza de Condomínios e Grande Porte">Limpeza de Condomínios</option>
                          <option value="Limpeza Pré ou Pós-Mudança">Limpeza Pré/Pós-Mudança</option>
                          <option value="Suporte 360º para Eventos">Suporte para Eventos</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Mensagem / Escopo (Opcional):</label>
                      <textarea
                        rows={4}
                        placeholder="Descreva detalhes como área em m², prazos, tipo de revestimento ou características do local..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark outline-none transition-all text-sm"
                      ></textarea>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        className="flex-1 bg-brand-dark hover:bg-brand-deep text-white font-bold py-4 rounded-xl transition-all uppercase tracking-wider text-xs flex items-center justify-center gap-2 cursor-pointer btn-hover-effect"
                      >
                        <Send className="w-4 h-4 text-brand-vibrant" />
                        <span>Solicitar Orçamento</span>
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-10 space-y-6"
                >
                  <div className="w-16 h-16 bg-brand-surface rounded-full flex items-center justify-center mx-auto border-2 border-brand-vibrant">
                    <CheckCircle2 className="w-10 h-10 text-brand-dark" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-extrabold text-brand-deep">Solicitação Enviada!</h4>
                    <p className="text-slate-500 text-sm max-w-md mx-auto">
                      Muito obrigado, <strong>{name}</strong>! Seus dados foram pré-processados. Como nosso suporte é humanizado, você pode falar direto no WhatsApp para agilizar:
                    </p>
                  </div>

                  <div className="p-4 bg-brand-surface/40 rounded-2xl border border-brand-dark/10 max-w-sm mx-auto text-left space-y-1.5 text-xs text-slate-700">
                    <p><strong>Serviço:</strong> {serviceType}</p>
                    <p><strong>Telefone:</strong> {phone}</p>
                    <p><strong>E-mail:</strong> {email}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setServiceType('Tipo de Serviço');
                        setMessage('');
                      }}
                      className="px-5 py-3.5 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors text-xs font-bold"
                    >
                      Enviar Outro
                    </button>
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/15"
                    >
                      <MessageSquare className="w-4 h-4 fill-white text-white" />
                      <span>Falar via WhatsApp Agora</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Details Side (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-10">
            <div className="space-y-4">
              <h4 className="text-3xl md:text-4xl font-extrabold text-brand-deep leading-tight">
                Vamos Construir um Ambiente Impecável Juntos
              </h4>
              <p className="text-slate-600">
                Seja uma única intervenção pós-obra ou cronogramas recorrentes de limpeza comercial de alto padrão, conte com processos de alto rigor técnico.
              </p>
            </div>

            {/* Core Info list */}
            <div className="space-y-6">
              
              {/* Phone info */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md shadow-brand-dark/5 border border-slate-100 shrink-0 text-brand-dark hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">WhatsApp Oficial</p>
                  <a
                    href="https://wa.me/5562981784453"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xl font-extrabold text-brand-deep hover:text-brand-dark transition-colors"
                  >
                    (62) 98178-4453
                  </a>
                </div>
              </div>

              {/* Email info */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md shadow-brand-dark/5 border border-slate-100 shrink-0 text-brand-dark hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">E-mail Comercial</p>
                  <a
                    href="mailto:ldelimpeza@gmail.com"
                    className="text-xl font-extrabold text-brand-deep hover:text-brand-dark transition-colors break-all"
                  >
                    ldelimpeza@gmail.com
                  </a>
                </div>
              </div>

              {/* Location info */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md shadow-brand-dark/5 border border-slate-100 shrink-0 text-brand-dark hover:scale-105 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">Localização / Atendimento</p>
                  <p className="text-xl font-extrabold text-brand-deep">
                    Goiânia - GO
                  </p>
                  <p className="text-xs text-slate-400 font-semibold mt-0.5">Atendimento em toda a Região Metropolitana</p>
                </div>
              </div>

            </div>

            {/* Social Media Links */}
            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Siga-nos nas Redes Sociais:</p>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com/ldelimpeza_"
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 bg-brand-deep hover:bg-brand-vibrant text-white hover:text-brand-deep rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-all duration-300"
                  aria-label="Instagram da L de Limpeza"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
