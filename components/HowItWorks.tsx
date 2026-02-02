'use client'

import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function HowItWorks() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation()
  
  const steps = [
    {
      step: '1',
      title: 'Register Machines',
      description: 'Add all your machines to the system with basic details like name, type, and purchase date.',
      gradient: 'bg-gradient-blue',
    },
    {
      step: '2',
      title: 'Log Activities',
      description: 'Record maintenance activities, repairs, and breakdowns as they happen in real-time.',
      gradient: 'bg-gradient-purple',
    },
    {
      step: '3',
      title: 'Pattern Analysis',
      description: 'Our rule-based engine processes the data to identify trends and risk factors.',
      gradient: 'bg-gradient-cyan',
    },
    {
      step: '4',
      title: 'Get Insights',
      description: 'Receive health scores and early failure indicators for each machine with actionable recommendations.',
      gradient: 'bg-gradient-blue',
    },
  ]

  return (
    <section id="how-it-works" className="min-h-screen py-20 md:py-24 bg-gradient-to-br from-card-dark to-primary-dark relative overflow-hidden flex items-center">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-blue/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div 
          ref={headerRef as any}
          className={`text-center mb-20 transition-all duration-1000 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="text-sm font-bold uppercase text-accent-cyan tracking-widest mb-4 block">Our Process</span>
          <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
            Four Steps To<br />
            <span className="gradient-text">Smart Maintenance</span>
          </h2>
        </div>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {steps.map(({ step, title, description, gradient }, index) => (
              <div
                key={step}
                className={`glass-panel p-8 rounded-3xl hover-lift transition-all duration-700`}
                style={{ 
                  transitionDelay: `${index * 150}ms`,
                  opacity: headerVisible ? 1 : 0,
                  transform: headerVisible ? 'translateY(0)' : 'translateY(30px)'
                }}
              >
                <div className="flex items-center mb-5">
                  <div className={`flex items-center justify-center h-14 w-14 rounded-2xl ${gradient} text-white text-2xl font-black mr-4 shadow-card`}>
                    {step}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{title}</h3>
                </div>
                <p className="text-slate-400 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
