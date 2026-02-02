'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass-panel shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="w-10 h-10 bg-gradient-blue rounded-xl flex items-center justify-center shadow-glow-blue">
              <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
              </svg>
            </div>
            <span className="ml-3 font-black text-xl text-white">FixFlow</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-slate-300 hover:text-white font-semibold transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('features')} className="text-slate-300 hover:text-white font-semibold transition-colors">
              Features
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-slate-300 hover:text-white font-semibold transition-colors">
              How it works
            </button>
            <button onClick={() => scrollToSection('solution')} className="text-slate-300 hover:text-white font-semibold transition-colors">
              Solution
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-slate-300 hover:text-white font-semibold transition-colors">
              Contact
            </button>
            <a 
              href="/login"
              className="bg-gradient-blue text-white py-3 px-8 rounded-xl hover:shadow-glow-blue font-bold transition-all transform hover:scale-105"
            >
              Login / Dashboard
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-primary-blue focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-6">
            <div className="flex flex-col space-y-3 bg-card-dark/95 rounded-2xl p-6 mt-4">
              <button onClick={() => scrollToSection('home')} className="text-slate-300 hover:text-white transition text-left font-semibold">
                Home
              </button>
              <button onClick={() => scrollToSection('features')} className="text-slate-300 hover:text-white transition text-left font-semibold">
                Features
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-slate-300 hover:text-white transition text-left font-semibold">
                How it works
              </button>
              <button onClick={() => scrollToSection('solution')} className="text-slate-300 hover:text-white transition text-left font-semibold">
                Solution
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-slate-300 hover:text-white transition text-left font-semibold">
                Contact
              </button>
              <button 
                onClick={() => scrollToSection('pricing')}
                className="bg-gradient-blue text-white px-6 py-3 rounded-xl hover:shadow-glow-blue transition text-center font-bold mt-4"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
