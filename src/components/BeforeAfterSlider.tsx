import React, { useState, useRef, useEffect } from 'react';
import { Sliders, Sparkles, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface Scene {
  id: string;
  label: string;
  beforeImg: string;
  afterImg: string;
  beforeDesc: string;
  afterDesc: string;
}

const scenes: Scene[] = [
  {
    id: 'pos-obra',
    label: 'Resíduos Pós-Obra',
    beforeImg: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200', // Dusty/rough construction site
    afterImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',  // Beautiful clean luxury house interior
    beforeDesc: 'Poeira de drywall acoplada, respingos de rejunte e restos de argamassa no porcelanato fino.',
    afterDesc: 'Superfícies desinfetadas, porcelanatos polidos com brilho espelhado e metais asseptizados.'
  },
  {
    id: 'vidros',
    label: 'Fachadas e Vidros',
    beforeImg: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200', // Industrial grime / metallic details
    afterImg: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',  // Glistening corporate glass building
    beforeDesc: 'Fumos de escapamento acumulados, marcas de chuva ácida e oxidação leve de esquadrias.',
    afterDesc: 'Transparência cristalina total, tratamento de esquadrias e remoção de marcas de água.'
  },
  {
    id: 'comercial',
    label: 'Limpeza comercial',
    beforeImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200', 
    afterImg: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200',  
    beforeDesc: 'Mobiliário com poeira acumulada, marcas de uso em vidros e carpetes sem limpeza adequada.',
    afterDesc: 'Superfícies desinfetadas, carpetes limpos com extratora e vidros perfeitamente polidos.'
  }
];

export default function BeforeAfterSlider() {
  const [activeScene, setActiveScene] = useState<Scene>(scenes[0]);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  return (
    <section id="antes-depois" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Left Column */}
          <div className="lg:w-5/12 space-y-6">
            <span className="text-brand-dark font-bold tracking-widest uppercase text-xs bg-brand-dark/10 px-3 py-1 rounded-full inline-block">
              Resultado Comprovado
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
              Resultados de Limpeza Pós-Obra e Comercial em Goiânia
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Arraste a barra central do simulador para comparar visualmente o estado dos ambientes antes e depois da atuação técnica da equipe <strong>L de Limpeza em Goiânia</strong>.
            </p>

            {/* Scene Selector */}
            <div className="pt-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Escolha um cenário para avaliar:</p>
              <div className="flex flex-wrap gap-2">
                {scenes.map((scene) => (
                  <button
                    key={scene.id}
                    onClick={() => {
                      setActiveScene(scene);
                      setSliderPosition(50);
                    }}
                    className={`px-4 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                      activeScene.id === scene.id
                        ? 'bg-brand-dark text-white shadow-md shadow-brand-dark/15'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-brand-deep'
                    }`}
                  >
                    {scene.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Current details */}
            <div className="p-5 bg-brand-surface rounded-2xl border border-brand-dark/10 space-y-3">
              <div className="flex items-start gap-2.5 text-slate-700 text-sm">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Antes:</strong> {activeScene.beforeDesc}
                </p>
              </div>
              <div className="flex items-start gap-2.5 text-slate-700 text-sm border-t border-brand-dark/10 pt-3">
                <Sparkles className="w-5 h-5 text-brand-dark shrink-0 mt-0.5" />
                <p>
                  <strong>Depois:</strong> {activeScene.afterDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Slider Right Column */}
          <div className="lg:w-7/12 w-full">
            <div
              ref={containerRef}
              className="relative aspect-video w-full rounded-3xl overflow-hidden shadow-2xl select-none bg-slate-900 border-4 border-slate-50 cursor-ew-resize"
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
            >
              {/* After Image (Base) */}
              <img
                src={activeScene.afterImg}
                alt={`Depois da limpeza profissional em Goiânia - ${activeScene.label}`}
                width="1200"
                height="675"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute bottom-4 right-4 bg-brand-dark/80 backdrop-blur-md text-white text-xs font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-lg pointer-events-none z-10">
                Depois
              </div>

              {/* Before Image (Top Clip) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src={activeScene.beforeImg}
                  alt={`Antes da limpeza profissional em Goiânia - ${activeScene.label}`}
                  width="1200"
                  height="675"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  style={{ width: containerRef.current?.getBoundingClientRect().width }}
                />
              </div>
              <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md text-white text-xs font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-lg pointer-events-none z-10">
                Antes
              </div>

              {/* Slider Handle Line */}
              <div
                role="slider"
                aria-label="Comparativo antes e depois de limpeza"
                aria-valuenow={Math.round(sliderPosition)}
                aria-valuemin={0}
                aria-valuemax={100}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setSliderPosition(Math.max(0, sliderPosition - 5));
                  if (e.key === 'ArrowRight') setSliderPosition(Math.min(100, sliderPosition + 5));
                }}
                className="absolute top-0 bottom-0 w-1 bg-white z-20 cursor-ew-resize flex items-center justify-center shadow-2xl focus:outline-none focus:ring-2 focus:ring-brand-vibrant"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Interactive Knob */}
                <div className="w-10 h-10 bg-white rounded-full shadow-2xl border-2 border-brand-dark flex items-center justify-center transform -translate-x-1/2 cursor-ew-resize active:scale-110 transition-transform">
                  <Sliders className="w-4 h-4 text-brand-dark transform rotate-90" />
                </div>
              </div>
            </div>
            <p className="text-center text-xs text-slate-400 mt-3 font-semibold uppercase tracking-wider">
              💡 Arraste ou clique na imagem para comparar
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
