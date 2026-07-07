import { useState, useEffect } from 'react'
import { Menu, X, Calendar } from 'lucide-react'
import logo from '../assets/logo.svg'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-navbar py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#hero" className="flex items-center gap-2">
              <img src={logo} alt="Slotty Logo" className="h-8 w-auto" />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#diferencial" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
              O Problema
            </a>
            <a href="#funcionalidades" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
              Funcionalidades
            </a>
            <a href="#portfolio" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
              Exemplos
            </a>
            <a href="#planos" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
              Planos
            </a>
            <a href="#faq" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
              Dúvidas
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#planos"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold text-black bg-white hover:bg-transparent hover:text-white border border-white transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.25)]"
            >
              Começar Agora
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 hover:text-white focus:outline-none p-2 rounded-lg"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full glass-navbar transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
        <div className="px-4 pt-2 pb-6 space-y-3 bg-[#0D0C0B] border-b border-white/5">
          <a
            href="#diferencial"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            O Problema
          </a>
          <a
            href="#funcionalidades"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            Funcionalidades
          </a>
          <a
            href="#portfolio"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            Exemplos
          </a>
          <a
            href="#planos"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            Planos
          </a>
          <a
            href="#faq"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            Dúvidas
          </a>
          <div className="pt-4 border-t border-white/5">
            <a
              href="#planos"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-4 py-3 rounded-xl text-base font-semibold text-black bg-white hover:bg-transparent hover:text-white border border-white transition-all duration-200"
            >
              Começar Agora
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
