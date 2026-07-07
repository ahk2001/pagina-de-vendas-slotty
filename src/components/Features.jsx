import { useState } from 'react'
import { LayoutDashboard, Smartphone, Users, ChevronRight, CheckCircle2, Calendar, UserCheck, Gift } from 'lucide-react'
import siteImg from '../assets/site.png'
import painelImg from '../assets/painel_slotty.png'
import funcionariosImg from '../assets/funcionarios.png'

export default function Features() {
  const [activeTab, setActiveTab] = useState('widget')

  const dashboardStats = [
    { label: 'AGENDAMENTOS HOJE', value: '18', change: 'Ver detalhes', color: 'text-slotty-orange-light' },
    { label: 'FATURAMENTO DIÁRIO', value: 'R$ 2.450,00', change: 'Ver faturamento', color: 'text-emerald-500' },
    { label: 'TICKET MÉDIO', value: 'R$ 136,00', change: 'Média de gastos', color: 'text-blue-500' },
    { label: 'CANCELAMENTOS', value: '1,1%', change: 'Taxa baixa', color: 'text-rose-500' },
  ]

  return (
    <section id="funcionalidades" className="py-24 bg-slotty-dark relative border-t border-white/5">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[60%] h-[35%] rounded-full bg-[radial-gradient(circle_at_center,rgba(171,66,0,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-slotty-orange-light font-bold mb-3">
            O que o Slotty faz por você
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Tudo o que você precisa para gerenciar sua agenda
          </p>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Funcionalidades práticas criadas para facilitar a vida do seu cliente e dar total controle da empresa para você.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto p-1.5 rounded-2xl glass-card border border-white/5">
          <button
            onClick={() => setActiveTab('widget')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
              activeTab === 'widget'
                ? 'bg-slotty-orange text-white shadow-[0_4px_15px_rgba(171,66,0,0.3)]'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            Site de Agendamento Grátis (Para Clientes)
          </button>
          
          <button
            onClick={() => setActiveTab('app')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
              activeTab === 'app'
                ? 'bg-slotty-orange text-white shadow-[0_4px_15px_rgba(171,66,0,0.3)]'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Painel de Gestão (Dono)
          </button>
          
          <button
            onClick={() => setActiveTab('equipe')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
              activeTab === 'equipe'
                ? 'bg-slotty-orange text-white shadow-[0_4px_15px_rgba(171,66,0,0.3)]'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Users className="w-4 h-4" />
            Controle de Equipe e Serviços
          </button>
        </div>

        {/* Dynamic Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            {activeTab === 'widget' && (
              <div className="space-y-6">
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-slotty-orange/10 text-slotty-orange-light mb-2">
                  <Gift className="w-6 h-6" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Seu estabelecimento ganha um site profissional de agendamento
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Ao assinar qualquer um de nossos planos, <strong>nós criamos o site do seu estabelecimento 100% de graça</strong>. É através deste link exclusivo que seus clientes consultam os serviços disponíveis e fazem os agendamentos online sozinhos.
                </p>
                <ul className="space-y-4 pt-2">
                  <li className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-slotty-orange-light shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-200 block text-xs sm:text-sm">Agendamento Online 24h/dia</strong>
                      <span className="text-slate-400 text-xs sm:text-sm">Seu cliente escolhe o serviço e agenda o horário ideal a qualquer hora, sem que você precise responder mensagens.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <UserCheck className="w-5 h-5 text-slotty-orange-light shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-200 block text-xs sm:text-sm">Seleção de profissional favorito</strong>
                      <span className="text-slate-400 text-xs sm:text-sm">O cliente tem autonomia para escolher qual funcionário prefere que realize o atendimento.</span>
                    </div>
                  </li>
                </ul>
              </div>
            )}

            {activeTab === 'app' && (
              <div className="space-y-6">
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-slotty-orange/10 text-slotty-orange-light mb-2">
                  <LayoutDashboard className="w-6 h-6" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Painel simples para você gerenciar o dia a dia
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Acompanhe seus horários de onde estiver pelo celular ou computador. Saiba exatamente quais clientes agendaram pelo site gratuito e acompanhe o faturamento do dia.
                </p>
                <ul className="space-y-4 pt-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-slotty-orange-light shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-200 block text-xs sm:text-sm">Visão geral da agenda</strong>
                      <span className="text-slate-400 text-xs sm:text-sm">Veja de forma visual todos os horários preenchidos da sua equipe.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-slotty-orange-light shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-200 block text-xs sm:text-sm">Relatório simples</strong>
                      <span className="text-slate-400 text-xs sm:text-sm">Acompanhe de perto as estatísticas básicas de faturamento e agendamentos realizados.</span>
                    </div>
                  </li>
                </ul>
              </div>
            )}

            {activeTab === 'equipe' && (
              <div className="space-y-6">
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-slotty-orange/10 text-slotty-orange-light mb-2">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Gerencie seus funcionários e horários de trabalho
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Adicione profissionais da sua equipe ao sistema para que eles tenham suas agendas separadas. Cada profissional tem sua escala de atendimento e folgas.
                </p>
                <ul className="space-y-4 pt-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-slotty-orange-light shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-200 block text-xs sm:text-sm">Horários individuais</strong>
                      <span className="text-slate-400 text-xs sm:text-sm">Defina o horário de início, término e folgas para cada profissional cadastrado.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-slotty-orange-light shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-200 block text-xs sm:text-sm">Evite horários duplicados</strong>
                      <span className="text-slate-400 text-xs sm:text-sm">Quando um horário é reservado com um profissional, ele é bloqueado automaticamente no sistema.</span>
                    </div>
                  </li>
                </ul>
              </div>
            )}

            <div className="pt-4">
              <a
                href="#planos"
                className="inline-flex items-center gap-2 text-slotty-orange-light font-bold hover:text-white transition-colors group cursor-pointer text-sm sm:text-base"
              >
                Escolher meu plano e garantir meu site grátis
                <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Real Screenshots */}
          <div className="lg:col-span-7 w-full flex justify-center">
            
            {activeTab === 'widget' && (
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-slate-950/40 group max-w-full">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#ab4200]/10 via-transparent to-transparent pointer-events-none" />
                <img
                  src={siteImg}
                  alt="Site de Agendamento Grátis"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            )}

            {activeTab === 'app' && (
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-slate-950/40 group max-w-full">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#ab4200]/10 via-transparent to-transparent pointer-events-none" />
                <img
                  src={painelImg}
                  alt="Painel de Gestão"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            )}

            {activeTab === 'equipe' && (
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-slate-950/40 group max-w-full">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#ab4200]/10 via-transparent to-transparent pointer-events-none" />
                <img
                  src={funcionariosImg}
                  alt="Controle de Equipe"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  )
}
