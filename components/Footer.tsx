'use client'

import { FormEvent } from 'react'

export default function Footer() {
  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Handle form submission
  }

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="min-h-screen py-20 md:py-24 bg-gradient-to-b from-card-dark to-primary-dark relative flex items-center">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
            <div className="animate-slide-in">
              <span className="text-sm font-bold uppercase text-primary-blue tracking-widest mb-4 block">Get in Touch</span>
              <h2 className="text-5xl font-black text-white mb-6 leading-tight">
                READY TO OPTIMIZE<br />
                <span className="gradient-text">YOUR MAINTENANCE?</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                Contact our team to schedule a demo or learn more about how we're transforming maintenance for MSMEs.
              </p>
              <div className="glass-panel p-8 rounded-3xl">
                <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 bg-gradient-blue p-3 rounded-xl shadow-glow-blue text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-white">Headquarters</p>
                      <p className="text-slate-400 mt-1 text-sm">
                        AICTE Student Innovation Center<br />
                        New Delhi, INDIA
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 bg-gradient-purple p-3 rounded-xl shadow-glow-purple text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-white">Email Us</p>
                      <p className="text-slate-400 mt-1 text-sm">contact@fixflow.demo</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <form className="glass-panel p-10 rounded-3xl shadow-card animate-scale-in" onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-bold text-primary-blue mb-2 uppercase tracking-wider">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-4 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-primary-blue mb-2 uppercase tracking-wider">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-4 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-bold text-primary-blue mb-2 uppercase tracking-wider">Work Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-4 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500"
                  placeholder="john@company.com"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-bold text-primary-blue mb-2 uppercase tracking-wider">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-4 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500"
                  placeholder="Tell us about your maintenance needs..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-blue text-white font-bold py-4 rounded-xl hover:shadow-glow-blue transition-all transform hover:scale-105 text-lg uppercase tracking-wide"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card-dark border-t border-white/10 text-white">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* About */}
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-blue rounded-xl flex items-center justify-center shadow-glow-blue">
                  <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
                  </svg>
                </div>
                <span className="ml-3 font-black text-xl">FixFlow</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                A preventive maintenance platform designed to help small manufacturing units reduce machine breakdowns through rule-based intelligence.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-white mb-4 text-lg uppercase tracking-wide">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#home" className="text-slate-400 hover:text-primary-blue transition font-semibold">Home</a></li>
                <li><a href="#features" className="text-slate-400 hover:text-primary-blue transition font-semibold">Features</a></li>
                <li><a href="#how-it-works" className="text-slate-400 hover:text-primary-blue transition font-semibold">How It Works</a></li>
                <li><a href="#solution" className="text-slate-400 hover:text-primary-blue transition font-semibold">Solution</a></li>
                <li><a href="#pricing" className="text-slate-400 hover:text-primary-blue transition font-semibold">Pricing</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-bold text-white mb-4 text-lg uppercase tracking-wide">Project Info</h3>
              <div className="glass-panel p-6 rounded-2xl">
                <p className="text-sm text-slate-400 leading-relaxed">
                  <strong className="text-white block mb-2">📚 AICTE Student Innovation Project</strong>
                  This platform is developed as part of an AICTE-approved student startup initiative demonstrating decision support systems for MSME sector maintenance management.
                </p>
                <p className="text-xs text-slate-500 mt-3">
                  Disclaimer: Educational prototype for demonstration purposes.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-8">
            <div className="text-center text-slate-400">
              <p>&copy; 2026 FixFlow. Student Innovation Project.</p>
              <p className="mt-2 text-sm">
                Built with dedication by engineering students | Powered by rule-based intelligence
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
