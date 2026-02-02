'use client'

import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function DashboardPreview() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation()
  const { elementRef: metricsRef, isVisible: metricsVisible } = useScrollAnimation()
  const { elementRef: machinesRef, isVisible: machinesVisible } = useScrollAnimation()
  
  const machines = [
    { name: 'CNC Machine #1', health: 85, status: 'Healthy', color: 'green', gradient: 'from-green-500 to-emerald-600' },
    { name: 'Lathe Machine #2', health: 62, status: 'Moderate', color: 'yellow', gradient: 'from-yellow-500 to-orange-500' },
    { name: 'Milling Machine #3', health: 38, status: 'Critical', color: 'red', gradient: 'from-red-500 to-rose-600' },
  ]

  const metrics = [
    { 
      label: 'Monthly Downtime', 
      value: '12 hrs', 
      change: '-25%', 
      positive: true, 
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    { 
      label: 'Maintenance Cost', 
      value: '₹24,500', 
      change: '-18%', 
      positive: true, 
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    { 
      label: 'Active Machines', 
      value: '15', 
      change: '+2', 
      positive: true, 
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
  ]

  return (
    <section id="dashboard-preview" className="min-h-screen py-20 md:py-24 bg-gradient-to-b from-primary-dark to-card-dark relative overflow-hidden flex items-center">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary-blue rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-purple rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header - Improved Design */}
        <div 
          ref={headerRef as any}
          className={`text-center mb-16 transition-all duration-1000 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="inline-flex items-center px-6 py-3 rounded-full glass-panel mb-6">
            <div className="w-2 h-2 rounded-full bg-primary-blue mr-3 animate-pulse" />
            <span className="text-sm font-bold uppercase text-primary-blue tracking-widest">Live Dashboard</span>
          </div>
          <h2 className="text-6xl md:text-7xl font-black text-white leading-tight mb-6">
            Real-Time
            <span className="block mt-2">
              <span className="gradient-text">Machine Insights</span>
            </span>
          </h2>
          <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Get instant visibility into your maintenance operations with powerful analytics
          </p>
          <div className="mt-6 flex items-center justify-center gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span>Live Data</span>
            </div>
            <span>•</span>
            <span>Sample demo shown</span>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="space-y-8 max-w-6xl mx-auto">
          {/* Key Metrics */}
          <div 
            ref={metricsRef as any}
            className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-1000 delay-200 ${metricsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            {metrics.map((metric, index) => (
              <div 
                key={index}
                className="glass-panel p-8 rounded-3xl hover-lift"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">{metric.label}</div>
                  <div className="text-primary-blue">{metric.icon}</div>
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-4xl font-black text-white">{metric.value}</div>
                  <div className={`text-lg font-bold px-3 py-1 rounded-full ${metric.positive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {metric.change}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Machine Health Status - Improved Design */}
          <div 
            ref={machinesRef as any}
            className={`transition-all duration-1000 delay-300 ${machinesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <h3 className="text-3xl font-black text-white mb-8 text-center">
              Machine Health Status
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {machines.map((machine, index) => (
                <div 
                  key={index} 
                  className="glass-panel p-8 rounded-3xl hover-lift group relative overflow-hidden"
                >
                  {/* Background gradient effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${machine.gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
                  
                  <div className="relative z-10">
                    {/* Machine name and status badge */}
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Machine ID</div>
                        <h4 className="font-bold text-white text-lg">{machine.name}</h4>
                      </div>
                      <div className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide ${
                        machine.color === 'green' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                        machine.color === 'yellow' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                        'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        {machine.status}
                      </div>
                    </div>

                    {/* Circular health score */}
                    <div className="flex items-center justify-center mb-6">
                      <div className="relative w-32 h-32">
                        {/* Background circle */}
                        <svg className="w-32 h-32 transform -rotate-90">
                          <circle
                            cx="64"
                            cy="64"
                            r="56"
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth="10"
                            fill="none"
                          />
                          {/* Progress circle */}
                          <circle
                            cx="64"
                            cy="64"
                            r="56"
                            stroke={`url(#gradient-${index})`}
                            strokeWidth="10"
                            fill="none"
                            strokeDasharray={`${2 * Math.PI * 56}`}
                            strokeDashoffset={`${2 * Math.PI * 56 * (1 - machine.health / 100)}`}
                            strokeLinecap="round"
                            className="transition-all duration-1000"
                          />
                        </svg>
                        
                        {/* SVG Gradients */}
                        <svg width="0" height="0">
                          <defs>
                            <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" className={machine.color === 'green' ? 'text-green-500' : machine.color === 'yellow' ? 'text-yellow-500' : 'text-red-500'} stopColor="currentColor" />
                              <stop offset="100%" className={machine.color === 'green' ? 'text-emerald-600' : machine.color === 'yellow' ? 'text-orange-500' : 'text-rose-600'} stopColor="currentColor" />
                            </linearGradient>
                          </defs>
                        </svg>

                        {/* Center text */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-4xl font-black text-white">{machine.health}</div>
                            <div className="text-xs text-slate-400 font-semibold">SCORE</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Additional info */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                      <div>
                        <div className="text-xs text-slate-500 mb-1">Last Check</div>
                        <div className="text-sm font-semibold text-slate-300">2 hrs ago</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 mb-1">Next Service</div>
                        <div className="text-sm font-semibold text-slate-300">
                          {machine.health > 70 ? '15 days' : machine.health > 50 ? '3 days' : 'Urgent'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center animate-slide-up" style={{ animationDelay: '0.7s' }}>
            <button className="group relative bg-gradient-blue text-white py-5 px-16 rounded-2xl font-bold hover:shadow-glow-blue transition-all transform hover:scale-105 overflow-hidden">
              <span className="relative z-10 flex items-center gap-3">
                EXPLORE FULL DASHBOARD
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
