import { useState, useEffect } from 'react'
import { Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    id: 1,
    quote: "O sistema reduziu nosso tempo de atendimento no WhatsApp em **mais de 85%**. Agora os clientes escolhem o serviço e agendam sozinhos.",
    author: "Douglas Silva",
    role: "Proprietário",
    company: "Barbearia Estilo & Arte",
  },
  {
    id: 2,
    quote: "Com o painel do Slotty, **consigo controlar a agenda de toda a equipe** de forma muito simples e sem nenhuma dor de cabeça.",
    author: "Camila Ramos",
    role: "Fundadora",
    company: "Clínica Dermalux",
  },
  {
    id: 3,
    quote: "A facilidade de gerenciar a agenda e os horários de atendimento **otimizou totalmente a rotina** do nosso estúdio.",
    author: "Mariana Souza",
    role: "Lash Designer",
    company: "Studio Glow",
  },
  {
    id: 4,
    quote: "Muito simples de configurar, o suporte é excelente e os clientes adoram a praticidade de **agendar em menos de 1 minuto**.",
    author: "Douglas Santos",
    role: "Gerente Geral",
    company: "Lava Rápido Premium",
  }
]

export default function Feedback() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Rotação automática a cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext()
    }, 5000)

    return () => clearInterval(interval)
  }, [activeIndex])

  const handleNext = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
      setIsTransitioning(false)
    }, 300) // tempo da animação de fade-out
  }

  const handleDotClick = (index) => {
    if (index === activeIndex) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveIndex(index)
      setIsTransitioning(false)
    }, 300)
  }

  // Função auxiliar para destacar as palavras em negrito
  const renderQuote = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g)
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} className="text-white font-semibold">
            {part.slice(2, -2)}
          </strong>
        )
      }
      return part
    })
  }

  const current = TESTIMONIALS[activeIndex]

  return (
    <section id="depoimentos" className="py-24 bg-[#0A0908] relative overflow-hidden">
      {/* Detalhe de luz sutil no fundo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-[radial-gradient(circle_at_center,rgba(171,66,0,0.03)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-5xl mx-auto">
          
          {/* Card Esquerdo: Destaque */}
          <div className="lg:col-span-4 rounded-3xl p-8 bg-[#131211] border border-white/[0.04] flex flex-col justify-between min-h-[320px] lg:min-h-auto">
            {/* Ícone de Aspas Gigante */}
            <div>
              <Quote className="w-16 h-16 text-slotty-orange-light/80 transform rotate-180 stroke-[1.5]" />
            </div>
            
            {/* Texto de Confiança */}
            <div className="mt-8">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight tracking-tight">
                Mais de 20+ negócios escalando.
              </h3>
              <p className="text-slotty-text-muted text-xs sm:text-sm mt-2 font-medium">
                Por que nossos clientes confiam em nós
              </p>
            </div>
          </div>

          {/* Card Direito: Depoimentos */}
          <div className="lg:col-span-8 rounded-3xl p-8 sm:p-10 bg-[#131211] border border-white/[0.04] flex flex-col justify-between min-h-[380px] lg:min-h-[420px] transition-all duration-300">
            
            {/* Topo: Dots de Navegação */}
            <div>
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleDotClick(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-6 bg-slotty-orange-light'
                        : 'w-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Ir para depoimento ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Texto do Depoimento */}
              <div className={`mt-8 transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
                <p className="text-xl sm:text-2xl text-slotty-text-muted leading-relaxed font-normal tracking-tight">
                  {renderQuote(current.quote)}
                </p>
              </div>
            </div>

            {/* Rodapé: Autor e Empresa */}
            <div className={`flex items-center justify-between mt-12 pt-6 border-t border-white/[0.05] transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
              
              {/* Autor */}
              <div className="flex items-center gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white leading-none">
                    {current.author}
                  </h4>
                  <p className="text-xs text-slotty-text-muted mt-1.5 leading-none">
                    {current.role}
                  </p>
                </div>
              </div>

              {/* Empresa / Logo */}
              <div className="text-right">
                <span className="text-xs font-black tracking-wider text-white/40 uppercase font-display">
                  {current.company}
                </span>
              </div>
              
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
