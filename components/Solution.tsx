'use client'

import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function Solution() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation()
  
  const solutions = [
    {
      title: 'Minimize Costs',
      description: 'Prevent over-stocking and leverage bulk purchasing insights for optimal budgeting.',
      gradient: 'bg-gradient-blue',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 1v22" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      title: 'Avoid Shortages',
      description: 'Ensure parts are available when needed, eliminating costly production delays.',
      gradient: 'bg-gradient-purple',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ),
    },
    {
      title: 'Improve Efficiency',
      description: 'Streamline your maintenance workflow and reduce manual planning efforts significantly.',
      gradient: 'bg-gradient-cyan',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      title: 'Enhance Decisions',
      description: 'Make strategic choices with confidence, backed by reliable data and early indicators.',
      gradient: 'bg-gradient-blue',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
    },
  ]

  return (
    <section id="solution" className="min-h-screen py-20 md:py-24 bg-primary-dark relative overflow-hidden flex items-center">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-accent-cyan rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-accent-purple rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div 
          ref={headerRef as any}
          className={`text-center mb-20 transition-all duration-1000 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="text-sm font-bold uppercase text-primary-blue tracking-widest mb-4 block">The Solution</span>
          <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
            Unlock Tangible<br />
            <span className="gradient-text">Business Value</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {solutions.map(({ title, description, gradient, icon }, index) => (
            <div
              key={title}
              className={`glass-panel p-8 rounded-3xl hover-lift transition-all duration-700`}
              style={{ 
                transitionDelay: `${index * 100}ms`,
                opacity: headerVisible ? 1 : 0,
                transform: headerVisible ? 'translateY(0)' : 'translateY(30px)'
              }}
            >
              <div className={`flex justify-center items-center mb-6 h-16 w-16 rounded-2xl ${gradient} shadow-card`}>
                {icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
