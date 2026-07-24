import React, { useState } from 'react';
import { MapPin, CheckCircle2, Search, Building, ShieldCheck, Clock } from 'lucide-react';

interface CityRegion {
  name: string;
  badge: string;
  neighborhoods: string[];
  description: string;
}

const regionsData: CityRegion[] = [
  {
    name: 'Goiânia - Região Nobre & Sul',
    badge: 'Atendimento Rápido',
    description: 'Atendimento prioritário em condomínios e lajes corporativas de alto padrão.',
    neighborhoods: [
      'Setor Bueno',
      'Setor Marista',
      'Setor Oeste',
      'Jardim Goiás',
      'Alphaville Flamboyant',
      'Alto da Glória',
      'Setor Sul',
      'Nova Suíça'
    ]
  },
  {
    name: 'Goiânia - DEMAIS SETORES',
    badge: 'Atendimento Integral',
    description: 'Cobertura completa para imóveis residenciais, comerciais e pós-obra.',
    neighborhoods: [
      'Setor Jaó',
      'Setor Eldorado',
      'Pedro Ludovico',
      'Negrão de Lima',
      'Setor Universitário',
      'Coimbra',
      'Aeroporto',
      'Centro'
    ]
  },
  {
    name: 'Aparecida de Goiânia',
    badge: 'Diário',
    description: 'Atendimento contínuo em áreas comerciais, industriais e residenciais.',
    neighborhoods: [
      'Cidade Empresarial',
      'Vila Brasília',
      'Jardim Luz',
      'Parque das Laranjeiras',
      'Polo Empresarial',
      'Buriti Sereno'
    ]
  },
  {
    name: 'Senador Canedo & Cidades Vizinhas',
    badge: 'Sob Agendamento',
    description: 'Projetos especiais, condomínios fechados, galpões e eventos.',
    neighborhoods: [
      'Senador Canedo',
      'Anápolis',
      'Trindade',
      'Goianira',
      'Hidrolândia',
      'Guapó'
    ]
  }
];

export default function ServiceAreas() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRegions = regionsData.map((region) => {
    if (!searchTerm.trim()) return region;
    const term = searchTerm.toLowerCase();
    const matchingNeighborhoods = region.neighborhoods.filter((n) =>
      n.toLowerCase().includes(term)
    );
    const matchesName = region.name.toLowerCase().includes(term);
    if (matchesName || matchingNeighborhoods.length > 0) {
      return {
        ...region,
        neighborhoods: matchesName ? region.neighborhoods : matchingNeighborhoods
      };
    }
    return null;
  }).filter(Boolean) as CityRegion[];

  return (
    <section id="regioes" className="py-20 bg-white border-t border-slate-100 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-brand-surface text-brand-dark px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-brand-dark/10">
            <MapPin className="w-4 h-4 text-brand-vibrant" />
            <span>Atendimento Regional</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark tracking-tight mb-4">
            Cidades e Regiões Atendidas
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto text-base md:text-lg">
            Atendemos <strong>residências, empresas, condomínios, indústrias e estabelecimentos comerciais</strong> em Goiânia, Aparecida de Goiânia, Anápolis, Brasília, Senador Canedo e demais regiões conforme a necessidade do cliente.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-md mx-auto relative">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                aria-label="Buscar bairro ou cidade em Goiânia e Região Metropolitana"
                placeholder="Busque seu bairro ou cidade (ex: Marista, Bueno, Anápolis)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-brand-dark focus:ring-2 focus:ring-brand-vibrant/20 outline-none text-sm transition-all shadow-sm bg-slate-50 focus:bg-white"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 text-xs text-slate-400 hover:text-slate-600 font-bold bg-slate-200 hover:bg-slate-300 rounded-full w-5 h-5 flex items-center justify-center"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Features Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 flex items-start gap-4">
            <div className="bg-brand-vibrant/20 p-3 rounded-xl text-brand-dark">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Vistoria sem Custo</h4>
              <p className="text-xs text-slate-600">Avaliamos o local presencialmente sem nenhuma taxa de deslocamento.</p>
            </div>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 flex items-start gap-4">
            <div className="bg-brand-vibrant/20 p-3 rounded-xl text-brand-dark">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Equipes Móveis</h4>
              <p className="text-xs text-slate-600">Frota equipada com maquinário profissional pronta para início imediato.</p>
            </div>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 flex items-start gap-4">
            <div className="bg-brand-vibrant/20 p-3 rounded-xl text-brand-dark">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Garantia de Entrega</h4>
              <p className="text-xs text-slate-600">Inspecionamos todos os detalhes antes da entrega final das chaves.</p>
            </div>
          </div>
        </div>

        {/* Regions Grid */}
        {filteredRegions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredRegions.map((region, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group hover:border-brand-vibrant/40"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-brand-vibrant" />
                    {region.name}
                  </h3>
                  <span className="text-xs font-bold bg-brand-surface text-brand-dark px-2.5 py-1 rounded-full border border-brand-vibrant/30">
                    {region.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-4">{region.description}</p>

                <div className="flex flex-wrap gap-2">
                  {region.neighborhoods.map((n, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-brand-vibrant/10 text-slate-700 hover:text-brand-dark text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200/60 transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-vibrant" />
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <MapPin className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <p className="font-bold text-slate-700 text-base mb-1">Nenhum bairro encontrado na busca</p>
            <p className="text-sm text-slate-500 max-w-md mx-auto mb-4">
              Mesmo que seu bairro não esteja listado explicitamente, atendemos toda Goiânia e região metropolitana sob consulta!
            </p>
            <a
              href={`https://wa.me/5562981784453?text=${encodeURIComponent(
                `Olá! Gostaria de saber se vocês atendem a região de ${searchTerm}.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-brand-dark hover:bg-brand-deep text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all"
            >
              Consultar Minha Região no WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
