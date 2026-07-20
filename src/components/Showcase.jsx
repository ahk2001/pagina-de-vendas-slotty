import { useState, useRef, useEffect } from 'react'
import { ExternalLink, Sparkles, Zap, ArrowUpRight } from 'lucide-react'
import bierebarbaPreview from '../assets/bierebarba_preview.png'
import vorastudioPreview from '../assets/vorastudio_preview.png'
import kryptoncarPreview from '../assets/kryptoncar_preview.png'

export default function Showcase() {
  const sites = [
    {
      id: 'bierebarba',
      title: 'Bière & Barba',
      tagline: 'Barbearia & Pub de Alta Costura',
      url: 'https://bierebarba.vercel.app/',
      image: bierebarbaPreview,
      description: 'Uma barbearia premium não vende apenas cortes; vende status e estilo de vida. Este site foi projetado com estética rústica-industrial, tons escuros e botões vibrantes para fazer o cliente agendar nos primeiros 5 segundos.',
      features: ['Estilo Rústico-Industrial', 'Foco em Conversão (CRO)', 'Otimização Mobile Absoluta', 'Tempo de Carregamento < 1s'],
      tech: ['React / Vite', 'Tailwind CSS', 'Animações Fluidas'],
      accentColor: 'from-[#ff7722] to-[#ab4200]',
      borderColor: 'rgba(255, 119, 34, 0.25)',
      glowColor: 'rgba(255, 119, 34, 0.15)'
    },
    {
      id: 'vorastudio',
      title: 'Vora Studio',
      tagline: 'Lash Design & Estética Premium',
      url: 'https://vorastudio.vercel.app/',
      image: vorastudioPreview,
      description: 'Estética de cílios e beleza de alto padrão exigem sofisticação, delicadeza e elegância visual. O site do Vora Studio utiliza minimalismo contemporâneo e transições fluidas para destacar serviços de lash design como verdadeiras obras de arte.',
      features: ['Estética Premium & Cílios', 'Transições de Tela Suaves', 'Imagens em Altíssima Definição', 'Performance Nota 100 no Lighthouse'],
      tech: ['React / Vite', 'Vanilla CSS', 'Micro-interações'],
      accentColor: 'from-[#a855f7] to-[#6366f1]',
      borderColor: 'rgba(168, 85, 247, 0.25)',
      glowColor: 'rgba(168, 85, 247, 0.15)'
    },
    {
      id: 'kryptoncar',
      title: 'Kripton Car',
      tagline: 'Estética Automotiva Premium',
      url: 'https://kryptoncar.vercel.app/',
      image: kryptoncarPreview,
      description: 'O mercado de estética automotiva exige altíssimo impacto visual e sensação de exclusividade. O site do Kripton Car combina um design dark industrial de elite com transições modernas para transmitir precisão, brilho e o cuidado detalhado que carros de alto padrão merecem.',
      features: ['Estética Automotiva de Elite', 'Design Dark Industrial', 'Transições Suaves e Modernas', 'Foco em Agendamento de Serviços'],
      tech: ['React / Vite', 'Vanilla CSS', 'Efeitos Especiais'],
      accentColor: 'from-[#f97316] to-[#64748b]',
      borderColor: 'rgba(249, 115, 22, 0.25)',
      glowColor: 'rgba(249, 115, 22, 0.15)'
    }
  ]

  return (
    <section id="portfolio" className="relative py-24 md:py-32 overflow-hidden bg-[#0D0C0B]">
      {/* Estilos CSS Injetados para Performance Nativa de Animação CSS */}
      <style>{`
        @keyframes blurSlideInLeft {
          0% {
            opacity: 0;
            transform: translateX(-70px);
            filter: blur(12px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
            filter: blur(0);
          }
        }
        @keyframes blurSlideInRight {
          0% {
            opacity: 0;
            transform: translateX(70px);
            filter: blur(12px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
            filter: blur(0);
          }
        }
        
        @keyframes floatGlowLeft {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(140px, -110px) scale(1.15);
          }
          66% {
            transform: translate(-90px, 80px) scale(0.9);
          }
        }
        @keyframes floatGlowRight {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(-120px, 100px) scale(1.18);
          }
        }
        
        .bg-glow-left {
          animation: floatGlowLeft 13s ease-in-out infinite alternate;
          will-change: transform;
        }
        .bg-glow-right {
          animation: floatGlowRight 17s ease-in-out infinite alternate;
          will-change: transform;
        }
        
        /* Estado inicial dos cards (invisível e com blur) */
        .showcase-card-animate-left {
          opacity: 0;
          transform: translateX(-70px);
          filter: blur(12px);
          will-change: transform, opacity, filter;
          pointer-events: none;
        }
        .showcase-card-animate-right {
          opacity: 0;
          transform: translateX(70px);
          filter: blur(12px);
          will-change: transform, opacity, filter;
          pointer-events: none;
        }

        /* Ativação das animações nativas quando o contêiner entra na viewport */
        .is-visible .showcase-card-animate-left {
          animation: blurSlideInLeft 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          pointer-events: auto;
        }
        .is-visible .showcase-card-animate-right {
          animation: blurSlideInRight 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          pointer-events: auto;
          animation-delay: 200ms; /* Atraso de cascata */
        }
      `}</style>

      {/* Background Cyber-Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:6rem_6rem] pointer-events-none" />
      
      {/* Luz Alaranjada/Dourada Contínua de Fundo (Glow da Slotty baseado na referência Fixa) */}
      <div className="absolute top-[-10%] left-[-20%] w-[70%] h-[120%] bg-[radial-gradient(circle_at_20%_50%,rgba(171,66,0,0.22)_0%,rgba(255,119,34,0.09)_35%,rgba(171,66,0,0.03)_60%,transparent_80%)] blur-[90px] pointer-events-none bg-glow-left" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[80%] bg-[radial-gradient(circle_at_80%_80%,rgba(255,119,34,0.07)_0%,rgba(171,66,0,0.02)_50%,transparent_80%)] blur-[110px] pointer-events-none bg-glow-right" />
      <div className="absolute top-[30%] left-[25%] w-[40%] h-[40%] bg-[radial-gradient(circle_at_center,rgba(171,66,0,0.04)_0%,transparent_70%)] blur-[80px] pointer-events-none" />
      
      {/* Linha Divisória de Luz Neon no Topo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-[#ab4200]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cabeçalho da Seção com Copy Agressivo e Inteligente */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ab4200]/10 border border-[#ab4200]/30 text-xs font-semibold text-slotty-orange-light mb-6 tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-slotty-orange-light shrink-0" />
            <span>A Alta Costura da Web</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-6 text-white leading-tight">
            NÃO ACREDITE EM PALAVRAS.<br />
            <span className="gradient-text-orange font-black">SINTA O PODER DO NOSSO "GRÁTIS".</span>
          </h2>
          
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Agências comuns cobram <strong className="text-white">R$ 5.000+</strong> por templates engessados no WordPress. Nós jogamos em outro nível: entregamos sites autorais de altíssima performance, com código limpo e animações premium. E sim, <strong>nossos clientes ganham um site desse padrão inteiramente grátis</strong> na assinatura do Slotty.
          </p>
        </div>

        {/* Grid de Cards dos Sites */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {sites.map((site, index) => (
            <ShowcaseCard key={site.id} site={site} index={index} />
          ))}
        </div>
        
      </div>
    </section>
  )
}

function ShowcaseCard({ site, index }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 })
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 })
  const [isVisible, setIsVisible] = useState(false)
  
  // Controle do scroll automático
  const [translateY, setTranslateY] = useState(0)
  
  const cardRef = useRef(null)
  const wrapperRef = useRef(null)
  const containerRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        } else {
          // Amortecimento assimétrico de viewport para evitar oscilações em rolagem milimétrica
          if (entry.intersectionRatio < 0.02) {
            setIsVisible(false)
          }
        }
      },
      { 
        threshold: [0.02, 0.15], // Entra em 15% e sai somente abaixo de 2%
        rootMargin: '0px 0px -80px 0px' 
      }
    )

    const currentWrapper = wrapperRef.current
    if (currentWrapper) {
      observer.observe(currentWrapper)
    }

    return () => {
      if (currentWrapper) {
        observer.unobserve(currentWrapper)
      }
    }
  }, [])

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    
    // Posição normalizada do mouse (-0.5 a 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5
    const mouseY = (e.clientY - rect.top) / height - 0.5
    
    // Rotação sutil (máximo de 8 graus para conforto visual)
    const maxRotate = 8
    setRotate({
      x: -mouseY * maxRotate,
      y: mouseX * maxRotate
    })

    // Coordenadas absolutas do spotlight
    const spotX = e.clientX - rect.left
    const spotY = e.clientY - rect.top
    setSpotlight({ x: spotX, y: spotY, opacity: 1 })
  }

  const handleMouseEnter = () => {
    if (containerRef.current && imgRef.current) {
      const containerHeight = containerRef.current.clientHeight
      const imgHeight = imgRef.current.clientHeight
      if (imgHeight > containerHeight) {
        // Rola até a borda inferior
        setTranslateY(containerHeight - imgHeight)
      }
    }
  }

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 })
    setSpotlight((prev) => ({ ...prev, opacity: 0 }))
    setTranslateY(0)
  }

  // Determinar a classe de animação com base no índice
  const animStyleClass = index % 2 === 0 
    ? 'showcase-card-animate-left' 
    : 'showcase-card-animate-right'

  return (
    <div
      ref={wrapperRef}
      className={`h-full ${isVisible ? 'is-visible' : ''}`}
    >
      <a 
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex flex-col h-full group/card outline-none cursor-pointer ${animStyleClass}`}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Título & Descrição superior */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-black tracking-tight text-white flex flex-wrap items-center gap-2">
              {site.title}
              <span className="text-xs font-normal tracking-wide px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400">
                {site.tagline}
              </span>
            </h3>
          </div>
          <div className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase flex items-center gap-1">
            <span>Ver Site</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        {/* Main Glassmorphic Card Container */}
        <div
          ref={cardRef}
          style={{
            transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.01, 1.01, 1)`,
            borderColor: rotate.x !== 0 ? site.borderColor : 'rgba(255, 255, 255, 0.06)',
            boxShadow: rotate.x !== 0 
              ? `0 25px 50px -12px rgba(0,0,0,0.7), 0 0 25px -5px ${site.glowColor}` 
              : '0 10px 30px -15px rgba(0,0,0,0.5)',
            transition: 'transform 0.15s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.3s ease, border-color 0.3s ease'
          }}
          className="relative flex-1 flex flex-col rounded-2xl border bg-[#141312]/30 backdrop-blur-3xl overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]"
        >
          {/* Spotlight que segue o cursor */}
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 z-10"
            style={{
              background: `radial-gradient(350px circle at ${spotlight.x}px ${spotlight.y}px, ${site.glowColor}, transparent 80%)`,
              opacity: spotlight.opacity,
            }}
          />

          {/* Janela de Navegador Simulada (Cabeçalho) */}
          <div className="h-11 bg-white/5 border-b border-white/5 px-4 flex items-center justify-between shrink-0 relative z-20">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            
            {/* Barra de Endereço Simulada */}
            <div className="h-6 w-1/2 max-w-xs bg-black/40 rounded-md border border-white/5 px-3 flex items-center justify-center gap-1.5 text-[10px] font-mono text-slate-400 select-none">
              <span className="truncate">{site.url.replace('https://', '')}</span>
            </div>

            {/* Status Indicator */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white/5 px-2.5 py-0.5 rounded text-[9px] font-mono text-slate-400 tracking-wider">
                AUTO-SCROLL
              </div>
            </div>
          </div>

          {/* Área Central de Visualização / Conteúdo */}
          <div 
            ref={containerRef}
            className="relative aspect-video w-full bg-[#0D0C0B] overflow-hidden shrink-0 border-b border-white/5 group/screen"
          >
            {/* Imagem de Preview com Zoom de Transição e Efeito Auto-Scroll no Hover */}
            <img 
              ref={imgRef}
              src={site.image} 
              alt={`Preview do site ${site.title}`}
              style={{
                transform: `translateY(${translateY}px)`,
                transition: translateY !== 0 ? 'transform 6.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'transform 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
              className="w-full h-auto absolute top-0 left-0 object-cover object-top opacity-85 group-hover/screen:opacity-95" 
            />

            {/* Overlay de Textura de Ruído */}
            <div className="absolute inset-0 bg-grain opacity-[0.03] pointer-events-none z-10" />

            {/* Botão Flutuante que aparece no Hover */}
            <div className="absolute inset-0 bg-black/30 group-hover/screen:bg-black/10 transition-colors duration-300 flex items-center justify-center z-15">
              <span className="px-5 py-3 rounded-xl bg-white text-black font-black text-xs tracking-widest uppercase flex items-center gap-2 shadow-2xl transition-all duration-300 transform translate-y-3 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100">
                <span>EXPLORAR SITE</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
            
            {/* Instrução no rodapé do preview */}
            <div className="absolute bottom-3 left-0 right-0 text-center text-[9px] font-mono text-slate-400 opacity-60 tracking-widest z-15 pointer-events-none group-hover/card:opacity-0 transition-opacity duration-300">
              CLIQUE PARA ABRIR
            </div>
          </div>

          {/* Detalhes e Argumentos de Conversão (Texto) */}
          <div className="p-6 md:p-8 flex-1 flex flex-col justify-between relative z-20">
            <div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
                {site.description}
              </p>

              {/* Badges de Funcionalidades em Destaque */}
              <div className="mb-6">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Destaques Estruturais:</div>
                <div className="flex flex-wrap gap-2">
                  {site.features.map((feature, i) => (
                    <span 
                      key={i} 
                      className="text-xs px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-slate-300 flex items-center gap-1.5 font-normal"
                    >
                      <Zap className="w-3.5 h-3.5 text-slotty-orange-light shrink-0" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Rodapé do Card com Tech Stack */}
            <div className="pt-6 border-t border-white/5 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Padrão Técnico:</span>
                <div className="flex gap-1.5">
                  {site.tech.map((t, idx) => (
                    <span key={idx} className="text-[10px] font-mono font-bold bg-white/5 px-2 py-0.5 rounded text-slate-300 border border-white/[0.02]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Link Principal */}
              <span className="text-xs font-bold text-slotty-orange-light group-hover/card:text-white flex items-center gap-1 transition-colors">
                Acessar site completo
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

        </div>
      </a>
    </div>
  )
}
