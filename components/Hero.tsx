'use client'

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-primary-dark pt-20">
      {/* Animated gradient background */}
      <div className="absolute inset-0 animated-gradient opacity-10" />
      
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }}
      />
      
      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-blue/30 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-accent-cyan/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 py-12">
        <div className="text-center lg:text-left animate-slide-up">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full glass-panel text-primary-blue text-sm font-semibold mb-8 hover:scale-105 transition-transform">
            <span className="flex h-2 w-2 rounded-full bg-primary-blue mr-2 animate-pulse" />
            AI-Powered Maintenance Platform
          </div>
          
          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
            Smart Maintenance
            <span className="block gradient-text mt-2">Predictive Insights</span>
          </h1>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            Eliminate unexpected breakdowns with our intelligent maintenance system. Get real-time health monitoring and predictive alerts for your manufacturing equipment.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-12">
            <button
              onClick={() => scrollToSection('dashboard-preview')}
              className="group relative bg-gradient-blue text-white py-4 px-10 rounded-xl font-bold hover:shadow-glow-blue transition-all transform hover:-translate-y-1 hover:scale-105"
            >
              <span className="relative z-10">View Live Dashboard</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-xl transition-opacity" />
            </button>
            <button
              onClick={() => scrollToSection('features')}
              className="glass-panel text-white py-4 px-10 rounded-xl font-semibold hover:bg-white/10 transition-all hover:scale-105"
            >
              Explore Features
            </button>
          </div>
          
          {/* Stats/Features */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-8 text-slate-400">
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-blue flex items-center justify-center shadow-glow-blue group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div>
                <p className="text-white font-bold text-lg">98%</p>
                <p className="text-sm">Accuracy</p>
              </div>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-purple flex items-center justify-center shadow-glow-purple group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div>
                <p className="text-white font-bold text-lg">50%</p>
                <p className="text-sm">Cost Reduction</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modern Dashboard Illustration */}
        <div className="relative hidden lg:block animate-float">
          <div className="relative">
            {/* Main dashboard card with glass effect */}
            <div className="glass-panel rounded-3xl p-8 shadow-card">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-white font-bold text-xl">Machine Health Monitor</h3>
                  <p className="text-slate-400 text-sm">Real-time Analytics</p>
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-blue rounded-2xl p-4 animate-scale-in" style={{ animationDelay: '0.2s' }}>
                  <div className="text-white/70 text-xs font-medium mb-1">Active Machines</div>
                  <div className="text-white text-3xl font-black">24</div>
                  <div className="flex items-center gap-1 mt-2 text-green-400 text-xs">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" /></svg>
                    <span>+8.5%</span>
                  </div>
                </div>
                <div className="bg-gradient-purple rounded-2xl p-4 animate-scale-in" style={{ animationDelay: '0.4s' }}>
                  <div className="text-white/70 text-xs font-medium mb-1">Health Score</div>
                  <div className="text-white text-3xl font-black">94</div>
                  <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                    <div className="bg-white h-2 rounded-full" style={{ width: '94%' }} />
                  </div>
                </div>
              </div>

              {/* Chart visualization */}
              <div className="bg-card-dark/50 rounded-2xl p-4 animate-scale-in" style={{ animationDelay: '0.6s' }}>
                <div className="text-slate-400 text-xs font-medium mb-3">Performance Trend</div>
                <div className="flex items-end gap-2 h-24">
                  {[60, 75, 68, 85, 78, 90, 94].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-primary-blue to-accent-cyan rounded-t-lg transition-all hover:opacity-80"
                      style={{ height: `${height}%`, animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              </div>

              {/* Alerts */}
              <div className="mt-4 space-y-2 animate-slide-in" style={{ animationDelay: '0.8s' }}>
                <div className="flex items-center gap-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <div className="flex-1">
                    <p className="text-yellow-400 text-xs font-semibold">Maintenance Due</p>
                    <p className="text-slate-400 text-xs">CNC Machine #5 - In 3 days</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-blue rounded-2xl shadow-glow-blue opacity-80 animate-pulse-slow" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-purple rounded-2xl shadow-glow-purple opacity-80 animate-pulse-slow" style={{ animationDelay: '1s' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
