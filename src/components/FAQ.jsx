import { useState } from 'react'
import { ChevronDown, MessageCircle, ArrowRight } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'Preciso baixar algum aplicativo no meu celular?',
      answer: 'Não! O Slotty funciona de forma 100% online. Você pode acessar sua agenda e gerenciar os horários direto pelo navegador do seu celular ou do seu computador com facilidade.',
    },
    {
      question: 'Como funciona o site de agendamento gratuito?',
      answer: 'Ao assinar qualquer um dos planos do Slotty (Mensal Flex ou Semestral Pro), nós criamos e ativamos o site de agendamentos do seu estabelecimento totalmente de graça. É por esse site que seus clientes poderão entrar, escolher os serviços e agendar horários online.',
    },
    {
      question: 'Meus clientes precisam baixar aplicativo para agendar?',
      answer: 'Não. Seus clientes agendam direto pelo site personalizado que disponibilizamos de graça para você. O agendamento é feito de forma super simples pelo navegador del celular deles, sem precisar instalar nada.',
    },
    {
      question: 'Posso cadastrar mais funcionários da minha equipe?',
      answer: 'Sim! Você pode cadastrar os membros da sua equipe para que cada profissional tenha sua própria agenda separada no sistema, evitando qualquer conflito de horários.',
    },
    {
      question: 'Como funciona a fidelidade de 6 meses do plano Semestral?',
      answer: 'O Plano Semestral Pro oferece um desconto especial mensal em troca do compromisso mínimo de uso por 6 meses. Caso você prefira não ter fidelidade e cancelar quando quiser, o ideal é optar pelo Plano Mensal Flex.',
    },
    {
      question: 'Quais as formas de pagamento aceitas?',
      answer: 'Aceitamos cartão de crédito ou Pix. Os pagamentos são processados com total segurança através da Kiwify, garantindo tranquilidade nas transações.',
    },
  ]

  const toggleFaq = (idx) => {
    if (openIndex === idx) {
      setOpenIndex(null)
    } else {
      setOpenIndex(idx)
    }
  }

  return (
    <section id="faq" className="py-24 bg-slotty-dark relative border-t border-white/5">
      <div className="absolute bottom-0 right-0 w-[30%] h-[30%] rounded-full bg-[radial-gradient(circle_at_center,rgba(171,66,0,0.05)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest text-slotty-orange-light font-bold mb-3">
            Dúvidas Frequentes
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Perguntas Frequentes
          </p>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Esclareça suas principais dúvidas sobre o funcionamento do Slotty.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'bg-[#181716] border-slotty-orange/30'
                    : 'bg-[#141312] border-white/5 hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none cursor-pointer"
                >
                  <span className="text-sm md:text-base font-bold text-white pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'transform rotate-180 text-slotty-orange-light' : ''
                    }`}
                  />
                </button>
                
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="px-5 pb-5 md:px-6 md:pb-6 text-xs md:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA box under FAQ */}
        <div className="mt-20 p-10 md:p-14 rounded-3xl bg-[#141312] border border-white/10 text-center relative overflow-hidden flex flex-col items-center justify-center max-w-4xl mx-auto shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]">
          {/* Radial orange glow from bottom */}
          <div className="absolute bottom-[-150px] left-0 w-full h-[350px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,119,34,0.85)_0%,rgba(255,119,34,0.4)_45%,rgba(171,66,0,0.2)_75%,transparent_100%)] blur-3xl pointer-events-none z-0" />
          
          {/* Dot grid pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-0" />

          {/* Grain texture overlay */}
          <div className="absolute inset-0 bg-grain opacity-[0.35] mix-blend-overlay pointer-events-none z-0" />

          <div className="relative z-10 flex flex-col items-center max-w-xl">
            <h4 className="text-2xl md:text-3.5xl font-bold text-white tracking-tight mb-3">
              Ainda tem alguma dúvida?
            </h4>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8">
              Converse diretamente com nossa equipe no WhatsApp para esclarecer qualquer dúvida e começar o quanto antes.
            </p>
            
            <a
              href="https://wa.me/5547991959708?text=Olá,%20gostaria%20de%20tirar%20algumas%20dúvidas%20sobre%20o%20Slotty!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#FFFDF9] hover:bg-white text-[#0D0C0B] font-semibold text-sm transition-all duration-300 hover:scale-[1.03] active:scale-95 shrink-0 cursor-pointer shadow-[0_12px_25px_-5px_rgba(255,119,34,0.2),0_8px_16px_rgba(0,0,0,0.4)]"
            >
              <span>Chamar no WhatsApp</span>
              <div className="w-8 h-8 rounded-full bg-[#0D0C0B] flex items-center justify-center text-white shrink-0">
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
