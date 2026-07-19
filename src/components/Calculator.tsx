import React, { useState, useEffect } from 'react';
import { Sliders, CheckCircle2, RefreshCw, MessageSquare, Sparkles, ClipboardList } from 'lucide-react';
import { motion } from 'motion/react';

interface ServiceStyle {
  id: string;
  name: string;
  defaultMsg: string;
}

const serviceStyles: ServiceStyle[] = [
  { 
    id: 'pos-obra-residencial', 
    name: 'Limpeza pós-Obra residencial',
    defaultMsg: 'Olá! Preciso de um orçamento pós-obra residencial. É uma limpeza detalhada para minha residência após reforma ou construção.'
  },
  { 
    id: 'pos-obra', 
    name: 'Limpeza Pós-Obra Especializada',
    defaultMsg: 'Olá! Preciso de um orçamento pós-obra. É uma limpeza pós-construção detalhada para remoção de poeira de gesso, rejunte e respingos de tinta.'
  },
  { 
    id: 'comercial', 
    name: 'Limpeza Comercial / Escritórios',
    defaultMsg: 'Olá! Gostaria de um orçamento para Limpeza Comercial de escritórios/consultório em Goiânia.'
  },
  { 
    id: 'mudanca', 
    name: 'Limpeza Pré ou Pós-Mudança',
    defaultMsg: 'Olá! Preciso de uma higienização profunda para mudança (assepsia pré ou pós-mudança) para deixar o imóvel pronto para morar.'
  }
];

export default function Calculator() {
  const [selectedService, setSelectedService] = useState<string>(serviceStyles[0].id);
  const [area, setArea] = useState<number>(150);
  const [dirtLevel, setDirtLevel] = useState<string>('Média'); // Leve, Média, Pesada
  const [isUrgent, setIsUrgent] = useState<boolean>(false);
  const [includeInsumos, setIncludeInsumos] = useState<boolean>(true);

  const handleReset = () => {
    setSelectedService(serviceStyles[0].id);
    setArea(150);
    setDirtLevel('Média');
    setIsUrgent(false);
    setIncludeInsumos(true);
  };

  const getWhatsAppLink = () => {
    const serviceName = serviceStyles.find((t) => t.id === selectedService)?.name || '';
    const text = `Olá! Montei um escopo de orçamento técnico personalizado no site L de Limpeza:\n\n` +
      `*Estilo de Limpeza:* ${serviceName}\n` +
      `*Área do Local:* ~${area} m²\n` +
      `*Grau de Sujeira:* ${dirtLevel}\n` +
      `*Prazo de Choque (Urgente):* ${isUrgent ? 'Sim, prioritário' : 'Normal'}\n` +
      `*Inclusão de Maquinário/Produtos:* ${includeInsumos ? 'Sim, completo por conta da L de Limpeza' : 'Não, forneço os insumos'}\n\n` +
      `Gostaria de solicitar a vistoria técnica gratuita no local para fecharmos o orçamento definitivo de acordo com a sujidade real. Como podemos agendar?`;

    return `https://wa.me/5562981784453?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="simulador" className="py-24 bg-brand-surface/40 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-vibrant/5 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-dark font-bold tracking-widest uppercase text-xs bg-brand-dark/10 px-3 py-1 rounded-full mb-4 inline-block">
            Escopo Sob Medida
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            Desenhe as Especificações do seu Projeto
          </h2>
          <p className="text-slate-600 mt-4 text-base md:text-lg">
            Como cada ambiente possui particularidades únicas no grau de sujidade e tipos de resíduos, nós avaliamos cada caso individualmente. Use o simulador abaixo para nos enviar os detalhes exatos e agendar sua vistoria.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Left Column - Variable Tuning */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-brand-dark/5 shadow-xl shadow-brand-dark/5 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-brand-dark" />
                <h3 className="font-bold text-lg text-brand-deep">Especificar Ambiente</h3>
              </div>
              <button
                onClick={handleReset}
                className="text-xs font-semibold text-slate-400 hover:text-brand-dark flex items-center gap-1 cursor-pointer transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Limpar Escolhas</span>
              </button>
            </div>

            {/* Service Type Selection */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 block">Selecione o Estilo de Limpeza:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {serviceStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedService(style.id)}
                    className={`p-3.5 rounded-xl border text-left font-bold text-xs transition-all cursor-pointer ${
                      selectedService === style.id
                        ? 'border-brand-dark bg-brand-surface/60 text-brand-deep shadow-sm ring-1 ring-brand-dark/30'
                        : 'border-slate-100 bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                    }`}
                  >
                    {style.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Area Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="font-bold text-slate-700">Área Estimada do Local:</span>
                <span className="bg-brand-dark text-white font-extrabold px-3 py-1 rounded-lg text-xs tracking-wide">
                  ~ {area} m²
                </span>
              </div>
              <input
                type="range"
                min="30"
                max="2000"
                step="10"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-dark focus:outline-none"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-bold">
                <span>30 m² (Foco Local)</span>
                <span>300 m² (Comercial Médio)</span>
                <span>1.000 m² (Grande Porte)</span>
                <span>2.000 m² + (Grandes Áreas)</span>
              </div>
            </div>

            {/* Dirt level Selection */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 block">Avaliação Prévia do Grau de Sujeira:</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'Leve', label: 'Leve / Poeira', desc: 'Apenas manutenção simples' },
                  { value: 'Média', label: 'Média / Rotina', desc: 'Acúmulo habitual de uso' },
                  { value: 'Pesada', label: 'Pesada / Crítica', desc: 'Pós-obra, rejunte, óleos' }
                ].map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setDirtLevel(level.value)}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      dirtLevel === level.value
                        ? 'border-brand-dark bg-brand-surface/60 text-brand-deep'
                        : 'border-slate-100 bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <p className="font-bold text-xs">{level.label}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-normal leading-tight">{level.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Checklist options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <label className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={isUrgent}
                  onChange={(e) => setIsUrgent(e.target.checked)}
                  className="w-4.5 h-4.5 rounded text-brand-dark focus:ring-brand-dark accent-brand-dark cursor-pointer"
                />
                <div>
                  <p className="text-xs font-bold text-slate-700">Prazo de Choque (Urgente)</p>
                  <p className="text-[10px] text-slate-400">Entrega rápida / Escopo prioritário</p>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={includeInsumos}
                  onChange={(e) => setIncludeInsumos(e.target.checked)}
                  className="w-4.5 h-4.5 rounded text-brand-dark focus:ring-brand-dark accent-brand-dark cursor-pointer"
                />
                <div>
                  <p className="text-xs font-bold text-slate-700">Equipamentos e Produtos Inclusos</p>
                  <p className="text-[10px] text-slate-400">Nós fornecemos todo o maquinário</p>
                </div>
              </label>
            </div>
          </div>

          {/* Right Column - Dynamic Briefing Showcase */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-brand-deep rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-brand-deep/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-vibrant/10 rounded-full blur-2xl"></div>
              
              <div className="flex items-center gap-2 mb-6">
                <ClipboardList className="w-5 h-5 text-brand-vibrant" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-vibrant">
                  Ficha de Escopo Gerada
                </span>
              </div>

              <div className="space-y-4 bg-white/5 p-5 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2.5">
                  <span className="text-slate-400">Estilo de Higienização:</span>
                  <span className="font-bold text-brand-vibrant text-right">
                    {serviceStyles.find((s) => s.id === selectedService)?.name}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2.5">
                  <span className="text-slate-400">Área Informada:</span>
                  <span className="font-bold text-white">~ {area} m²</span>
                </div>
                <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2.5">
                  <span className="text-slate-400">Grau de Sujeira:</span>
                  <span className="font-bold text-white">{dirtLevel}</span>
                </div>
                <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2.5">
                  <span className="text-slate-400">Urgência:</span>
                  <span className={`font-bold ${isUrgent ? 'text-amber-400' : 'text-slate-300'}`}>
                    {isUrgent ? 'Sim (Alta Prioridade)' : 'Normal'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Maquinário/Produtos L de Limpeza:</span>
                  <span className="font-bold text-white">{includeInsumos ? 'Sim, completo' : 'Não'}</span>
                </div>
              </div>

              {/* Informative explanation about how they work */}
              <div className="mt-6 space-y-3">
                <div className="flex gap-2 items-start text-xs text-slate-300 leading-relaxed">
                  <Sparkles className="w-4.5 h-4.5 text-brand-vibrant shrink-0 mt-0.5" />
                  <p>
                    <strong>Por que não geramos valores automáticos?</strong> Cada ambiente possui particularidades críticas (grau de sujidade, tipos de incrustações, fragilidade de acabamentos). Orçamos de forma individualizada para oferecer o valor mais justo e preciso do mercado.
                  </p>
                </div>
              </div>

              {/* Instant WhatsApp Action */}
              <div className="mt-8">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-brand-vibrant hover:bg-emerald-400 text-brand-deep font-extrabold py-4 rounded-xl transition-all shadow-lg shadow-brand-vibrant/20 text-center flex items-center justify-center gap-3 text-sm uppercase tracking-wider"
                >
                  <MessageSquare className="w-5 h-5 fill-brand-deep text-brand-deep" />
                  <span>Enviar para Vistoria Técnica</span>
                </a>
              </div>
            </div>

            {/* Vistoria Gratuita Callout */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 text-sm">Vistoria Sem Compromisso</h5>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Agendamos uma visita ao seu local para avaliar precisamente a necessidade e entregar o plano técnico ideal de forma 100% gratuita em Goiânia.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
