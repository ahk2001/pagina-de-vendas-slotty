import { useState, useEffect } from 'react'
import { ShieldCheck, X } from 'lucide-react'

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Verifica se o usuário já aceitou anteriormente
    const hasAccepted = localStorage.getItem('slotty_consent_accepted')
    if (!hasAccepted) {
      // Pequeno atraso para o popup surgir com mais elegância após o carregamento da página
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('slotty_consent_accepted', 'true')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div
      className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:bottom-8 md:max-w-md w-auto z-[100] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] animate-in fade-in slide-in-from-bottom-8"
      style={{
        animationDuration: '1000ms',
        animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <div className="relative border border-white/10 bg-[#141312]/80 backdrop-blur-2xl rounded-2xl p-5 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.12)] flex flex-col sm:flex-row gap-4 items-start">
        {/* Glow de fundo sutil do popup */}
        <div className="absolute -top-12 -left-12 w-24 h-24 bg-slotty-orange/15 rounded-full blur-2xl pointer-events-none" />

        {/* Ícone de Escudo de Segurança */}
        <div className="p-2.5 rounded-xl bg-slotty-orange/10 border border-slotty-orange/20 text-slotty-orange-light shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>

        {/* Conteúdo Textual */}
        <div className="flex-1 space-y-3">
          <div>
            <h4 className="text-sm font-bold text-white tracking-tight">Privacidade e Termos</h4>
            <p className="text-xs text-slate-300 leading-relaxed mt-1">
              Valorizamos sua privacidade. Ao continuar navegando no site da Slotty, você concorda com os nossos{' '}
              <a
                href="/termos.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slotty-orange-light hover:underline font-semibold"
              >
                Termos de Uso
              </a>{' '}
              e nossa{' '}
              <a
                href="/privacidade.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slotty-orange-light hover:underline font-semibold"
              >
                Política de Privacidade
              </a>.
            </p>
          </div>

          {/* Botões de Ação */}
          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={handleAccept}
              className="px-4 py-2 rounded-lg bg-white text-black text-xs font-bold transition-all duration-200 hover:bg-slate-100 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-lg"
            >
              Aceitar e Continuar
            </button>
            <button
              onClick={() => setIsVisible(false)}
              className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Fechar temporariamente"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
