import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BusinessCarousel from './components/BusinessCarousel'
import PainPoints from './components/PainPoints'
import Features from './components/Features'
import Feedback from './components/Feedback'
import Showcase from './components/Showcase'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import CookieConsent from './components/CookieConsent'

export default function App() {
  return (
    <div className="min-h-screen bg-slotty-dark text-white selection:bg-slotty-orange selection:text-white">
      {/* Barra de Navegação */}
      <Navbar />

      {/* Hero Section (Abertura + Vídeo do Remotion) */}
      <Hero />

      {/* Carrossel de Negócios */}
      <BusinessCarousel />

      {/* Dores vs. Solução */}
      <PainPoints />

      {/* Funcionalidades em Destaque */}
      <Features />

      {/* Seção de Feedback */}
      <Feedback />

      {/* Seção Showcase de Exemplos de Sites Grátis */}
      <Showcase />

      {/* Seção de Planos (Assinatura Kiwify) */}
      <Pricing />

      {/* FAQ (Perguntas Frequentes) */}
      <FAQ />

      {/* Rodapé e Selos de Segurança */}
      <Footer />

      {/* Popup de Consentimento de Cookies e Termos */}
      <CookieConsent />
    </div>
  )
}
