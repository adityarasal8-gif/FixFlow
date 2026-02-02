export default function Pricing() {
  const plans = [
    {
      name: 'Free Plan',
      price: 'Free Forever',
      description: 'Perfect for getting started',
      features: [
        '1 Machine',
        'Basic maintenance logs',
        'Manual health tracking',
        'Email support',
        'No credit card required',
      ],
      highlight: false,
      cta: 'Start Free',
    },
    {
      name: 'MSME Plan',
      price: '₹499 - ₹999/month',
      description: 'For small manufacturing units',
      features: [
        'Unlimited machines',
        'Complete maintenance logs',
        'Automated health scoring',
        'Preventive scheduler',
        'Failure visualization',
        'Technician tracking',
        'Priority support',
        'Monthly reports',
      ],
      highlight: true,
      cta: 'Request Demo',
    },
  ]

  return (
    <section id="pricing" className="min-h-screen py-20 md:py-24 bg-primary-dark relative overflow-hidden flex items-center">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-accent-cyan rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-accent-purple rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 animate-slide-up">
          <span className="text-sm font-bold uppercase text-accent-cyan tracking-widest mb-4 block">Pricing</span>
          <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
            Simple,<br />
            <span className="gradient-text">Transparent Pricing</span>
          </h2>
          <p className="text-slate-400 mt-6 text-lg max-w-2xl mx-auto">
            Start free and scale as your business grows
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`glass-panel p-10 rounded-3xl transition-all duration-300 animate-scale-in ${
                plan.highlight 
                  ? 'border-2 border-primary-blue shadow-glow-blue transform md:scale-105 hover:scale-110' 
                  : 'border border-white/10 hover-lift'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {plan.highlight && (
                <div className="bg-gradient-purple text-white text-sm font-bold px-4 py-2 rounded-xl inline-block mb-6 uppercase tracking-wide shadow-glow-purple">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-3xl font-black text-white mb-3">
                {plan.name}
              </h3>
              
              <div className="text-4xl font-black gradient-text mb-3">
                {plan.price}
              </div>
              
              <p className="text-slate-400 mb-8">
                {plan.description}
              </p>
              
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <svg className="w-6 h-6 text-primary-blue mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-300 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full py-4 rounded-2xl font-bold transition-all duration-300 text-lg ${
                  plan.highlight
                    ? 'bg-gradient-blue text-white hover:shadow-glow-blue transform hover:scale-105'
                    : 'bg-card-dark text-white hover:bg-slate-700 border-2 border-primary-blue'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <p className="text-slate-400 text-lg">
            Need a custom plan for larger operations?{' '}
            <a href="#contact" className="text-primary-blue font-bold hover:text-accent-cyan transition-colors">
              Contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
