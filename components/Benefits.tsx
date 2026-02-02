export default function Benefits() {
  const benefits = [
    {
      title: 'Reduce Breakdowns',
      description: 'Preventive approach catches issues before they become failures',
      icon: '✅',
    },
    {
      title: 'Lower Maintenance Cost',
      description: 'Planned maintenance is 3-5x cheaper than emergency repairs',
      icon: '💵',
    },
    {
      title: 'Improve Planning',
      description: 'Schedule maintenance during non-production hours',
      icon: '🗓️',
    },
    {
      title: 'Increase Machine Lifespan',
      description: 'Regular care extends equipment life by years',
      icon: '⚙️',
    },
    {
      title: 'Suitable for MSMEs',
      description: 'Affordable, simple, and designed for small manufacturing units',
      icon: '🏢',
    },
    {
      title: 'Digital Record Keeping',
      description: 'Never lose maintenance history or warranty information',
      icon: '💾',
    },
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Benefits for Your Business
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real impact on your bottom line and operational efficiency
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-white to-slate-50 p-6 rounded-lg shadow-md hover:shadow-lg transition border border-slate-200"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-slate-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <div className="bg-primary-600 text-white p-8 rounded-lg shadow-lg inline-block">
            <h3 className="text-2xl font-semibold mb-3">
              Ready to Transform Your Maintenance?
            </h3>
            <p className="text-primary-100 mb-6">
              Join MSMEs who are already preventing breakdowns
            </p>
            <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
