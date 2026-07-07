import { Scissors, Sparkles, Crown, Eye, Heart, Paintbrush, Car, Dumbbell, Flame, Activity } from 'lucide-react'

export default function BusinessCarousel() {
  const businesses = [
    { name: 'Barbearias', icon: Scissors },
    { name: 'Salões de Beleza', icon: Sparkles },
    { name: 'Nail Design', icon: Crown },
    { name: 'Lash Design', icon: Eye },
    { name: 'Clínicas de Estética', icon: Heart },
    { name: 'Estúdios de Tatuagem', icon: Paintbrush },
    { name: 'Lava Rápido', icon: Car },
    { name: 'Estética Automotiva', icon: Car },
    { name: 'Personal Trainers', icon: Dumbbell },
    { name: 'Estúdios de Pilates', icon: Flame },
    { name: 'Yoga & Meditação', icon: Flame },
    { name: 'Spas & Massagem', icon: Sparkles },
    { name: 'Consultórios & Clínicas', icon: Activity },
  ]

  // Triplicar para rolagem contínua sem quebras
  const listItems = [...businesses, ...businesses, ...businesses]

  return (
    <div className="w-full bg-[#0A0908] py-10 border-y border-white/5 relative overflow-hidden select-none">
      {/* Luz de fundo sutil de neon/glow laranja */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-20 bg-slotty-orange/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-20 bg-slotty-orange/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Título minimalista e moderno acima do carrossel */}
      <div className="text-center mb-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-slotty-orange-light/80 font-semibold">
          Multi-Nicho
        </p>
        <h3 className="text-xs text-slate-500 font-medium mt-1">
          Perfeito para qualquer modelo de negócio de serviços
        </h3>
      </div>

      {/* Container do Marquee com Máscara Gradual de Opacidade */}
      <div className="flex overflow-hidden relative carousel-mask">
        <div className="animate-marquee gap-16 items-center">
          {listItems.map((item, idx) => {
            const IconComponent = item.icon
            return (
              <div
                key={idx}
                className="flex items-center gap-3.5 cursor-pointer shrink-0"
              >
                {/* Ícone Laranja e Texto Branco como padrão: a máscara cuida do degradê nas extremidades */}
                <IconComponent className="w-5 h-5 text-slotty-orange-light shrink-0" />
                <span className="text-2xl sm:text-3xl font-medium font-display tracking-wide text-white">
                  {item.name}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}


