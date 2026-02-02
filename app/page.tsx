'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import Solution from '@/components/Solution'
import DashboardPreview from '@/components/DashboardPreview'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-cream antialiased">
      <Navbar />
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <Solution />
      <DashboardPreview />
      <Footer />
    </main>
  )
}
