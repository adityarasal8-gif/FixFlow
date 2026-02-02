'use client'

import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function Problem() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation()
  
  const problems = [
    {
      title: 'No Records',
      description: 'Paper logs lost or incomplete',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
      gradient: 'bg-gradient-blue',
    },
    {
      title: 'Breakdowns',
      description: 'Unexpected machine failures',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      gradient: 'bg-gradient-purple',
    },
    {
      title: 'Downtime',
      description: 'High cost of emergency repairs',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
      gradient: 'bg-gradient-cyan',
    },
    {
      title: 'Planning',
      description: 'No maintenance scheduling',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
      gradient: 'bg-gradient-blue',
    },
    {
      title: 'Visibility',
      description: 'No machine health insight',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
      gradient: 'bg-gradient-purple',
    },
    {
      title: 'Costs',
      description: 'Unpredictable maintenance budget',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
          <path d="M12 18V6" />
        </svg>
      ),
      gradient: 'bg-gradient-cyan',
    },
  ]

  return (
    <section id="challenges" className="min-h-screen py-20 md:py-24 bg-gradient-to-b from-primary-dark to-card-dark relative overflow-hidden flex items-center">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-blue rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-purple rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div 
          ref={headerRef as any}
          className={`text-center mb-20 transition-all duration-1000 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="text-sm font-bold uppercase text-primary-blue tracking-widest mb-4 block">Challenges</span>
          <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
            The Reality of<br />
            <span className="gradient-text">MSME Maintenance</span>
          </h2>
          <p className="text-slate-400 mt-6 text-lg max-w-2xl mx-auto">
            Small manufacturing units face critical challenges that impact productivity and costs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {problems.map(({ title, description, icon, gradient }, index) => (
            <div
              key={title}
              className={`group glass-panel p-8 rounded-3xl hover-lift transition-all duration-700`}
              style={{ 
                transitionDelay: `${index * 100}ms`,
                opacity: headerVisible ? 1 : 0,
                transform: headerVisible ? 'translateY(0)' : 'translateY(30px)'
              }}
            >
              <div className={`${gradient} rounded-2xl p-4 mb-5 inline-flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-card`}>
                {icon}
              </div>
              <h3 className="font-bold text-white text-xl mb-3">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
