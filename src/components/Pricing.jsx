import { Check, Sparkles } from 'lucide-react'

export default function Pricing() {
  const commonFeatures = [
    'Site de agendamento do estabelecimento (GRÁTIS)',
    'Controle de Funcionários e Equipe',
    'Cadastro de profissionais da equipe',
    'Sem limite de agendamentos no mês',
    'Painel de controle de horários simples',
    'Configuração rápida e fácil',
    'Suporte direto por WhatsApp',
  ]

  return (
    <section id="planos" className="py-24 bg-[#0A0908] relative border-t border-white/5">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[40%] h-[40%] rounded-full bg-[radial-gradient(circle_at_center,rgba(171,66,0,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[40%] h-[40%] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,119,34,0.04)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-slotty-orange-light font-bold mb-3">
            Preços
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Escolha o melhor plano para o seu negócio
          </p>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Ganhe o site completo de agendamentos do seu estabelecimento em qualquer uma das opções abaixo.
          </p>
        </div>

        {/* Pricing Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Plano Mensal Flex */}
          <div className="glass-card-orange rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 transform hover:-translate-y-2 group">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Plano Mensal Flex</h3>
                  <p className="text-xs text-slate-400 mt-1">Liberdade total</p>
                </div>
                <span className="text-[10px] font-bold text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                  Sem Fidelidade
                </span>
              </div>

              {/* Price */}
              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-slate-400 text-sm font-semibold">R$</span>
                <span className="text-4xl sm:text-5xl font-black text-white">69,90</span>
                <span className="text-slate-400 text-sm font-medium">/ mês</span>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm mb-6 leading-relaxed">
                Ganhe o site de agendamento grátis e tenha liberdade total para testar o sistema. Cancele quando quiser, sem multas.
              </p>

              <hr className="border-white/5 mb-6" />

              {/* Feature List */}
              <ul className="space-y-4 mb-8 text-left">
                {commonFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    {idx === 0 ? (
                      <Check className="w-5 h-5 text-slotty-orange-light shrink-0 mt-0.5" />
                    ) : (
                      <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    <span className={`text-xs sm:text-sm ${idx === 0 ? 'text-white font-bold' : 'text-slate-300'}`}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <div className="mt-auto">
              <a
                href="https://www.asaas.com/c/7enqypakle2p2gh0"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 rounded-xl text-center text-sm font-bold text-white bg-white/5 hover:bg-white/10 border border-white/10 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                Assinar Plano Flexível
              </a>
              <span className="block text-center text-[10px] text-slate-500 mt-3">
                Cancele quando quiser. Pagamento via Asaas.
              </span>
            </div>
          </div>

          {/* Plano Semestral Pro (DESTAQUE / RECOMENDADO) */}
          <div className="relative rounded-3xl p-8 bg-gradient-to-br from-[#121110] to-[#25150C] border-2 border-slotty-orange flex flex-col justify-between transition-all duration-300 transform md:-translate-y-4 hover:md:-translate-y-6 shadow-[0_20px_40px_rgba(171,66,0,0.25)] group overflow-hidden">
            
            {/* Mais Vendido Ribbon */}
            <div className="absolute top-0 right-0">
              <div className="bg-slotty-orange text-white text-[10px] font-black uppercase tracking-wider px-6 py-1.5 rotate-45 translate-x-7 translate-y-3 shadow-md">
                Mais Vendido
              </div>
            </div>

            {/* Glowing Accent */}
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-slotty-orange/20 rounded-full blur-2xl pointer-events-none group-hover:bg-slotty-orange/30 transition-all duration-500" />

            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-1.5">
                    Plano Semestral Pro
                    <Sparkles className="w-4.5 h-4.5 text-slotty-orange-light animate-pulse" />
                  </h3>
                  <p className="text-xs text-slotty-orange-light font-medium mt-1">Mais econômico</p>
                </div>
                <span className="text-[10px] font-bold text-white bg-slotty-orange/20 border border-slotty-orange/35 px-2.5 py-1 rounded-full mr-7 md:mr-6">
                  Fidelidade 6 meses
                </span>
              </div>

              {/* Price */}
              <div className="mb-6 text-left">
                <div className="flex items-baseline gap-1">
                  <span className="text-slate-400 text-sm font-semibold">R$</span>
                  <span className="text-5xl sm:text-6xl font-black text-white gradient-text-orange">49,90</span>
                  <span className="text-slate-400 text-sm font-medium">/ mês</span>
                </div>
                <div className="text-[10px] text-slate-400 font-medium mt-1.5">
                  Cobrado mensalmente. Economia inteligente de quase 30%.
                </div>
              </div>

              {/* Tagline */}
              <p className="text-slate-300 text-xs sm:text-sm mb-6 leading-relaxed">
                Garanta o site do seu estabelecimento grátis e o menor preço mensal de mercado assinando o plano com fidelidade de 6 meses.
              </p>

              <hr className="border-slotty-orange/20 mb-6" />

              {/* Feature List */}
              <ul className="space-y-4 mb-8 text-left">
                {commonFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-slotty-orange-light shrink-0 mt-0.5" />
                    <span className={`text-xs sm:text-sm ${idx === 0 ? 'text-white font-bold' : 'text-slate-200'}`}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <div className="mt-auto">
              <a
                href="https://www.asaas.com/c/m6qanpfwxmofmj7t"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 rounded-xl text-center text-sm font-bold text-black bg-white hover:bg-slotty-orange hover:text-white border border-white hover:border-slotty-orange active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:shadow-[0_0_30px_rgba(171,66,0,0.6)] cursor-pointer"
              >
                Garantir Plano Pro Semestral
              </a>
              <span className="block text-center text-[10px] text-slate-500 mt-3">
                Sem taxa de adesão. Pagamento via Asaas.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
