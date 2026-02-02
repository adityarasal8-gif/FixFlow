'use client'

import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function Features() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation()
  
  const features = [
    {
      title: 'Machine Registry',
      description: 'Maintain a complete digital inventory of all machines with specifications, purchase date, and current status.',
      gradient: 'bg-gradient-blue',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
    {
      title: 'Digital Logs',
      description: 'Record every service, repair, and inspection with dates, costs, and technician details in one place.',
      gradient: 'bg-gradient-purple',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
    },
    {
      title: 'Health Scoring',
      description: 'Automated 0-100 health scoring based on maintenance history and failure patterns using rule-based intelligence.',
      gradient: 'bg-gradient-cyan',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
    },
  ]

  return (
    <section id="features" className="min-h-screen py-20 md:py-24 bg-primary-dark relative overflow-hidden flex items-center">
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div 
          ref={headerRef as any}
          className={`text-center mb-20 transition-all duration-1000 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="text-sm font-bold uppercase text-accent-purple tracking-widest mb-4 block">Platform Features</span>
          <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
            Everything You Need<br />
            <span className="gradient-text">To Prevent Failures</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map(({ title, description, gradient, icon }, index) => (
            <div
              key={title}
              className={`group glass-panel p-10 rounded-3xl hover-lift cursor-pointer transition-all duration-700`}
              style={{ 
                transitionDelay: `${index * 150}ms`,
                opacity: headerVisible ? 1 : 0,
                transform: headerVisible ? 'translateY(0)' : 'translateY(30px)'
              }}
            >
              <div className={`${gradient} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-card group-hover:scale-110 transition-transform`}>{icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
              <p className="text-slate-400 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
