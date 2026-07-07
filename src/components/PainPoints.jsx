import { useState, useEffect } from 'react'
import { AlertTriangle, Zap, Check, MessageSquare, Bell, Smartphone, User, DollarSign } from 'lucide-react'

export default function PainPoints() {
  const [step, setStep] = useState(0)

  // Controla o loop do mini motion de mensagens (roda a cada 2.5 segundos)
  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 5)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="diferencial" className="py-24 bg-[#0A0908] relative">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[50%] rounded-full bg-[radial-gradient(circle_at_center,rgba(171,66,0,0.04)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-slotty-orange-light font-bold mb-3">
            O Problema vs. A Solução
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Como você prefere passar o seu dia?
          </p>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Veja a diferença real de gerenciar seu estabelecimento pelo WhatsApp vs. deixar o Slotty fazer tudo no piloto automático.
          </p>
        </div>

        {/* Mini Motion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* LADO ESQUERDO: O Caos do WhatsApp */}
          <div className="rounded-2xl p-6 bg-gradient-to-b from-[#120F0D] to-[#140C07] border border-red-950/20 flex flex-col justify-between overflow-hidden relative min-h-[460px]">
            {/* Header do Chat */}
            <div>
              <div className="flex items-center gap-3 pb-4 border-b border-white/5 mb-6">
                <div className="w-10 h-10 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 animate-pulse" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    WhatsApp Comercial
                  </h3>
                  <span className="text-[10px] text-red-400 font-semibold bg-red-500/5 px-2 py-0.5 rounded-full">
                    Digitando... conversas infinitas
                  </span>
                </div>
              </div>

              {/* Chat Simulation Area */}
              <div className="space-y-3 flex flex-col text-xs sm:text-sm">
                
                {/* Msg 1 */}
                <div className="bg-[#1C1A19] text-slate-300 p-3 rounded-2xl rounded-tl-none max-w-[85%] text-left self-start transition-all duration-500">
                  <p className="font-semibold text-red-400 text-[10px] mb-1">Cliente</p>
                  <span>Olá! Tem algum horário livre para sábado à tarde? Gostaria de cortar cabelo e fazer a barba.</span>
                  <span className="block text-[8px] text-slate-500 text-right mt-1">21:30</span>
                </div>

                {/* Msg 2 - Aparece no passo >= 1 */}
                <div className={`bg-[#2C211A] text-slate-200 p-3 rounded-2xl rounded-tr-none max-w-[85%] text-left self-end transition-all duration-500 ${step >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
                  <p className="font-semibold text-slotty-orange-light text-[10px] mb-1">Você (No dia seguinte)</p>
                  <span>Bom dia! No sábado tenho às 14h ou às 17h. Qual fica melhor para você?</span>
                  <span className="block text-[8px] text-slate-400/50 text-right mt-1">09:15</span>
                </div>

                {/* Msg 3 - Aparece no passo >= 2 */}
                <div className={`bg-[#1C1A19] text-slate-300 p-3 rounded-2xl rounded-tl-none max-w-[85%] text-left self-start transition-all duration-500 ${step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
                  <p className="font-semibold text-red-400 text-[10px] mb-1">Cliente (3 horas depois)</p>
                  <span>Pode ser às 14h. Consegue marcar?</span>
                  <span className="block text-[8px] text-slate-500 text-right mt-1">12:40</span>
                </div>

                {/* Msg 4 - Aparece no passo >= 3 */}
                <div className={`bg-[#2C211A] text-slate-200 p-3 rounded-2xl rounded-tr-none max-w-[85%] text-left self-end transition-all duration-500 ${step >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
                  <p className="font-semibold text-slotty-orange-light text-[10px] mb-1">Você</p>
                  <span>Putz, as 14h acabei de preencher pelo telefone... Consegue às 17h ou na sexta?</span>
                  <span className="block text-[8px] text-slate-400/50 text-right mt-1">12:55</span>
                </div>

                {/* Msg 5 - Aparece no passo >= 4 */}
                <div className={`bg-[#1C1A19] text-slate-300 p-3 rounded-2xl rounded-tl-none max-w-[85%] text-left self-start transition-all duration-500 ${step >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
                  <p className="font-semibold text-red-400 text-[10px] mb-1">Cliente</p>
                  <span>Ah, 17h fica tarde. Deixa para a próxima então, obrigado...</span>
                  <span className="block text-[8px] text-slate-500 text-right mt-1">14:10</span>
                </div>

              </div>
            </div>

            {/* Bottom Status */}
            <div className="mt-8 pt-4 border-t border-white/5 text-center text-xs text-red-400/70 font-semibold flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
              Resultado: Horário perdido, cliente frustrado e tempo desperdiçado.
            </div>
          </div>

          {/* LADO DIREITO: A Paz do Slotty */}
          <div className="rounded-2xl p-6 bg-gradient-to-b from-[#121110] to-[#1E140C] border border-slotty-orange/30 flex flex-col justify-between overflow-hidden shadow-[0_15px_40px_rgba(171,66,0,0.1)] relative min-h-[460px]">
            {/* Header das Notificações */}
            <div>
              <div className="flex items-center gap-3 pb-4 border-b border-white/5 mb-6">
                <div className="w-10 h-10 rounded-full bg-slotty-orange/20 text-slotty-orange-light flex items-center justify-center shadow-[0_0_10px_rgba(171,66,0,0.2)]">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    Notificações do Slotty
                  </h3>
                  <span className="text-[10px] text-slotty-orange-light font-bold bg-[#ab4200]/10 px-2 py-0.5 rounded-full">
                    Piloto Automático Ativo
                  </span>
                </div>
              </div>

              {/* Push Notifications Area */}
              <div className="space-y-3 flex flex-col text-xs sm:text-sm">
                
                {/* Notificação 1: Novo Agendamento */}
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-start gap-3 text-left">
                  <div className="p-2 rounded-lg bg-slotty-orange/20 text-slotty-orange-light shrink-0">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white block">Novo agendamento recebido!</span>
                    <span className="text-slate-300 block mt-0.5">Mariana S. agendou Corte de Cabelo para Sábado às 14:00.</span>
                    <span className="text-[8px] text-slate-500 block mt-1">Feito pelo seu site de agendamentos</span>
                  </div>
                </div>

                {/* Notificação 2: Agendamento Confirmado */}
                <div className={`p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-start gap-3 text-left transition-all duration-500 ${step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white block">Agendamento Confirmado!</span>
                    <span className="text-slate-300 block mt-0.5">Você confirmou o agendamento de Mariana S. pelo painel.</span>
                    <span className="text-[8px] text-slate-500 block mt-1">Confirmado pelo estabelecimento</span>
                  </div>
                </div>

                {/* Notificação 3: Caixa Previsto */}
                <div className={`p-3.5 rounded-xl bg-[#ab4200]/5 border border-slotty-orange/20 flex items-start gap-3 text-left transition-all duration-500 ${step >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
                  <div className="p-2 rounded-lg bg-slotty-orange/20 text-slotty-orange-light shrink-0">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white block">Previsão de Caixa Atualizada</span>
                    <span className="text-slate-300 block mt-0.5">Faturamento previsto para sábado subiu para R$ 1.840,00.</span>
                    <span className="text-[8px] text-slotty-orange-light block mt-1">+R$ 80,00 adicionados</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom Status */}
            <div className="mt-8 pt-4 border-t border-slotty-orange/10 text-center text-xs text-slotty-orange-light font-bold flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-slotty-orange animate-ping" />
              Resultado: Agenda lotada automaticamente, sem você gastar 1 minuto.
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
