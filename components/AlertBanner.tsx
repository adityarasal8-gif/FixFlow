'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import type { Machine } from '@/utils/mockData'

export default function AlertBanner() {
  const [machines, setMachines] = useState<Machine[]>([])
  const [showBanner, setShowBanner] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    // Only show on dashboard pages
    if (!pathname.startsWith('/dashboard')) return

    const storedMachines = localStorage.getItem('machines')
    if (storedMachines) {
      const machineData: Machine[] = JSON.parse(storedMachines)
      setMachines(machineData)

      // Check for critical machines or overdue maintenance
      const today = new Date()
      const criticalMachines = machineData.filter(m => m.status === 'Critical')
      const overdueMachines = machineData.filter(m => new Date(m.nextService) < today)

      if (criticalMachines.length > 0 || overdueMachines.length > 0) {
        setShowBanner(true)
      }
    }
  }, [pathname])

  if (!showBanner || pathname === '/dashboard') return null

  const criticalMachines = machines.filter(m => m.status === 'Critical')
  const overdueMachines = machines.filter(m => new Date(m.nextService) < new Date())

  return (
    <div className="fixed top-0 left-0 right-0 z-50 lg:ml-72">
      <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 backdrop-blur-xl border-b border-red-500/30">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5 text-red-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p className="text-white font-bold text-sm">
                  {criticalMachines.length > 0 && (
                    <span>{criticalMachines.length} machine(s) in critical condition</span>
                  )}
                  {criticalMachines.length > 0 && overdueMachines.length > 0 && <span> • </span>}
                  {overdueMachines.length > 0 && (
                    <span>{overdueMachines.length} machine(s) overdue for maintenance</span>
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="text-slate-300 hover:text-white transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
