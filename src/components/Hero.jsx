import { Calendar, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-slotty-dark">
      {/* Video de Background com Filtro e Ajustes de Legibilidade */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <video
          src="/92578-636710029_medium.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-35"
          style={{
            filter: 'hue-rotate(150deg) saturate(1.4) contrast(1.1) brightness(0.65)',
          }}
        />
        {/* Camadas de Overlay para escurecer e colorizar */}
        <div className="absolute inset-0 bg-[#0D0C0B]/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#ab4200]/20 via-transparent to-transparent mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0C0B] via-transparent to-[#0D0C0B]" />
      </div>

      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[radial-gradient(circle_at_center,rgba(171,66,0,0.15)_0%,transparent_70%)] blur-3xl pointer-events-none z-10" />
      <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,119,34,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none z-10" />

      {/* Degradê de transição super suave para a próxima seção */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/80 to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Badge simples com a novidade do site grátis */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ab4200]/10 border border-slotty-orange/30 text-xs sm:text-sm text-slotty-orange-light mb-8">
            <Sparkles className="w-4 h-4 text-slotty-orange-light shrink-0" />
            <span>Ganhe o site do seu estabelecimento de graça ao assinar</span>
          </div>

          {/* Headline Simples */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            Sua agenda cheia,<br />
            <span className="gradient-text-orange font-black">seu tempo livre de volta.</span>
          </h1>

          {/* Subheadline adaptada com a oferta do site grátis */}
          <p className="text-base sm:text-lg md:text-xl text-slate-200 font-normal leading-relaxed mb-10 max-w-2xl drop-shadow-[0_1px_5px_rgba(0,0,0,0.5)]">
            Assine o Slotty e <strong>ganhe o site do seu estabelecimento 100% de graça</strong>. É por esse site que seus clientes escolhem os serviços, agendam horários sozinhos e você recebe tudo organizado no seu painel.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16 w-full justify-center px-4 sm:px-0">
            <a
              href="#planos"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white gradient-orange-full hover:brightness-110 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(171,66,0,0.3)] animate-pulse-glow"
            >
              <Calendar className="w-5 h-5" />
              Escolher Plano e Ganhar Site Grátis
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#funcionalidades"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 active:scale-95 transition-all duration-300"
            >
              Como Funciona
            </a>
          </div>

          {/* Core features list */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-300 mb-12">
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full border border-white/5 backdrop-blur-sm">
              <CheckCircle2 className="w-4 h-4 text-slotty-orange-light shrink-0" /> Site grátis incluso
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full border border-white/5 backdrop-blur-sm">
              <CheckCircle2 className="w-4 h-4 text-slotty-orange-light shrink-0" /> Agendamento online simples
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full border border-white/5 backdrop-blur-sm">
              <CheckCircle2 className="w-4 h-4 text-slotty-orange-light shrink-0" /> Gestão de Funcionários
            </span>
          </div>

        </div>
      </div>
    </section>
  )
}
