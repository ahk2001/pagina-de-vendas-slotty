import { useState, useEffect } from 'react'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      const options = {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }
      const formatter = new Intl.DateTimeFormat('en-US', options)
      // Ajusta o horário em 1 minuto para corrigir o atraso
      const adjustedDate = new Date(Date.now() + 60000)
      setTime(`${formatter.format(adjustedDate)} Brasília, BR`)
    }
    updateClock()
    const timer = setInterval(updateClock, 60000)
    return () => clearInterval(timer)
  }, [])

  return (
    <footer className="bg-[#080706] text-white pt-24 pb-0 relative overflow-hidden border-t border-white/[0.03]">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[300px] rounded-full bg-[radial-gradient(circle_at_center,rgba(171,66,0,0.02)_0%,transparent_80%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-20">
          
          {/* Left Column: Clock, Slogan & Action */}
          <div className="md:col-span-5 space-y-6">
            <div className="text-xs text-slate-400 font-mono tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-slotty-orange-light animate-ping" />
              {time || '12:00 PM Brasília, BR'}
            </div>
            
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight max-w-sm leading-snug">
              Agendamento online e gestão simplificada para o seu negócio crescer.
            </h3>

            <div>
              <a
                href="#planos"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs transition-all hover:bg-white/95 hover:scale-[1.02] cursor-pointer"
              >
                <span>+</span> Começar agora
              </a>
            </div>
          </div>

          {/* Center Column: Capsule Badge (hidden on mobile, centered on desktop) */}
          <div className="md:col-span-3 flex md:justify-center">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.05] text-[10px] sm:text-xs font-medium">
              <span className="text-slotty-orange-light">✦ Status</span>
              <span className="text-white/40">|</span>
              <span className="text-white/70">Sistema 100% Online</span>
            </div>
          </div>

          {/* Right Columns: Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            {/* Explore */}
            <div className="space-y-4">
              <span className="text-xs font-bold text-white/40 uppercase tracking-widest block">Explorar</span>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <a href="#hero" className="text-slate-400 hover:text-white transition-colors">Início</a>
                </li>
                <li>
                  <a href="#diferencial" className="text-slate-400 hover:text-white transition-colors">Diferencial</a>
                </li>
                <li>
                  <a href="#funcionalidades" className="text-slate-400 hover:text-white transition-colors">Recursos</a>
                </li>
                <li>
                  <a href="#portfolio" className="text-slate-400 hover:text-white transition-colors">Exemplos</a>
                </li>
                <li>
                  <a href="#planos" className="text-slate-400 hover:text-white transition-colors">Planos</a>
                </li>
              </ul>
            </div>

            {/* Socials */}
            <div className="space-y-4">
              <span className="text-xs font-bold text-white/40 uppercase tracking-widest block">Redes Sociais</span>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">Instagram</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">WhatsApp</a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Middle: Divider & Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center py-8 border-t border-white/[0.04] gap-4 text-[10px] sm:text-xs text-slate-500 font-medium tracking-wide">
          <div>
            <span>© {currentYear} SLOTTY STUDIO. TODOS OS DIREITOS RESERVADOS.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">TERMOS DE USO</a>
            <a href="#" className="hover:text-white transition-colors">POLÍTICA DE PRIVACIDADE</a>
          </div>
        </div>

      </div>

      {/* Giant Bottom Text */}
      <div className="footer-giant-container">
        <h1 className="w-full text-center text-[23.5vw] font-black tracking-[-0.05em] leading-none bg-gradient-to-t from-[#ff4500] via-[#ab4200] to-transparent bg-clip-text text-transparent opacity-100 translate-y-[2%] md:translate-y-[5%] whitespace-nowrap">
          SLOTTY
        </h1>
      </div>
    </footer>
  )
}
