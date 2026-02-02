'use client'

import { useState, useEffect } from 'react'
import { mockMachines, mockLogs, calculateHealthScore } from '@/utils/mockData'
import type { Machine, MaintenanceLog } from '@/utils/mockData'
import { BarChart, PieChart, LineChart } from '@/components/Charts'

export default function DashboardPage() {
  const [machines, setMachines] = useState<Machine[]>([])
  const [logs, setLogs] = useState<MaintenanceLog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Force clear old data and reload with updated mock data (2026 dates)
    // This ensures dashboard displays current data
    localStorage.removeItem('machines')
    localStorage.removeItem('maintenanceLogs')
    
    // Load fresh mock data
    setMachines(mockMachines)
    localStorage.setItem('machines', JSON.stringify(mockMachines))
    
    setLogs(mockLogs)
    localStorage.setItem('maintenanceLogs', JSON.stringify(mockLogs))
    
    setLoading(false)
  }, [])

  // Recalculate health scores
  const machinesWithUpdatedHealth = machines.map(machine => {
    const health = calculateHealthScore(machine.id, logs, machine)
    return {
      ...machine,
      healthScore: health.score,
      status: health.status
    }
  })

  // Calculate summary statistics
  const totalMachines = machinesWithUpdatedHealth.length
  const atRiskMachines = machinesWithUpdatedHealth.filter(m => m.status === 'Attention' || m.status === 'Critical').length
  
  // Calculate machines due for maintenance this week
  const today = new Date()
  const nextWeek = new Date(today)
  nextWeek.setDate(today.getDate() + 7)
  const dueThisWeek = machinesWithUpdatedHealth.filter(m => {
    const nextService = new Date(m.nextService)
    return nextService >= today && nextService <= nextWeek
  }).length

  // Calculate total downtime (last 30 days)
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(today.getDate() - 30)
  const totalDowntime = logs
    .filter(log => new Date(log.date) >= thirtyDaysAgo)
    .reduce((sum, log) => sum + log.downtimeHours, 0)

  if (loading) {
    return (
      <div className="p-6 lg:p-10 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-semibold">Loading dashboard data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-black text-white mb-2">Dashboard</h1>
        <p className="text-slate-400">Rule-based decision support for production maintenance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Machines */}
        <div className="glass-panel p-6 rounded-2xl hover-lift">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-blue rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <span className="text-3xl font-black text-white">{totalMachines}</span>
          </div>
          <p className="text-slate-300 font-semibold">Total Machines</p>
          <p className="text-slate-500 text-sm mt-1">Active production units</p>
        </div>

        {/* At Risk */}
        <div className="glass-panel p-6 rounded-2xl hover-lift">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <span className="text-3xl font-black text-white">{atRiskMachines}</span>
          </div>
          <p className="text-slate-300 font-semibold">At Risk</p>
          <p className="text-slate-500 text-sm mt-1">Need attention or critical</p>
        </div>

        {/* Due This Week */}
        <div className="glass-panel p-6 rounded-2xl hover-lift">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-purple rounded-xl flex items-center justify-center shadow-glow-purple">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-3xl font-black text-white">{dueThisWeek}</span>
          </div>
          <p className="text-slate-300 font-semibold">Due This Week</p>
          <p className="text-slate-500 text-sm mt-1">Scheduled maintenance</p>
        </div>

        {/* Total Downtime */}
        <div className="glass-panel p-6 rounded-2xl hover-lift">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-cyan rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-3xl font-black text-white">{totalDowntime}h</span>
          </div>
          <p className="text-slate-300 font-semibold">Total Downtime</p>
          <p className="text-slate-500 text-sm mt-1">Last 30 days</p>
        </div>
      </div>

      {/* Machine Health Status Table */}
      <div className="glass-panel p-6 rounded-2xl mb-8">
        <h2 className="text-2xl font-black text-white mb-6">Machine Health Status</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Machine</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Type</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Health Score</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Status</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Last Check</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Next Service</th>
              </tr>
            </thead>
            <tbody>
              {machinesWithUpdatedHealth.map((machine) => {
                const health = calculateHealthScore(machine.id, logs, machine)
                return (
                  <tr key={machine.id} className="border-b border-white/5 hover:bg-white/5 transition">
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-white font-semibold">{machine.name}</p>
                        <p className="text-slate-500 text-sm">{machine.id}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-300">{machine.type}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex-1 max-w-[120px] h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              health.score >= 70 ? 'bg-green-500' : 
                              health.score >= 40 ? 'bg-yellow-500' : 
                              'bg-red-500'
                            }`}
                            style={{ width: `${health.score}%` }}
                          />
                        </div>
                        <span className="text-white font-bold">{health.score}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                        health.status === 'Good' ? 'bg-green-500/20 text-green-400' :
                        health.status === 'Attention' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {health.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-300">{machine.lastCheck}</td>
                    <td className="py-4 px-4 text-slate-300">{machine.nextService}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Cost Analysis by Machine Type */}
        <BarChart
          title="Maintenance Cost by Machine Type"
          data={(() => {
              const costByType: Record<string, number> = {}
              machines.forEach(machine => {
                const machineLogs = logs.filter(log => log.machineId === machine.id)
                const totalCost = machineLogs.reduce((sum, log) => sum + log.cost, 0)
                if (totalCost > 0) {
                  costByType[machine.type] = (costByType[machine.type] || 0) + totalCost
                }
              })
              const chartData = Object.entries(costByType).map(([label, value]) => ({
                label,
                value,
                color: 'bg-gradient-blue'
              }))
              return chartData.length > 0 ? chartData : [{ label: 'No Data', value: 0, color: 'bg-slate-500' }]
            })()}
        />

        {/* Health Distribution */}
        <PieChart
          title="Machine Health Distribution"
          data={(() => {
              const healthData = [
                {
                  label: 'Good',
                  value: machinesWithUpdatedHealth.filter(m => m.status === 'Good').length,
                  color: '#10b981'
                },
                {
                  label: 'Attention',
                  value: machinesWithUpdatedHealth.filter(m => m.status === 'Attention').length,
                  color: '#f59e0b'
                },
                {
                  label: 'Critical',
                  value: machinesWithUpdatedHealth.filter(m => m.status === 'Critical').length,
                  color: '#ef4444'
                }
              ].filter(d => d.value > 0)
              return healthData.length > 0 ? healthData : [{ label: 'No Data', value: 1, color: '#64748b' }]
            })()}
        />
      </div>

      {/* Downtime Trend */}
      <div className="mb-8">
        <LineChart
          title="Downtime Trend (Last 30 Days)"
          data={(() => {
              const downtimeByDate: Record<string, number> = {}
              const thirtyDaysAgo = new Date()
              thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
              
              // Get all dates in last 30 days
              const allDates: string[] = []
              for (let i = 0; i < 30; i++) {
                const date = new Date()
                date.setDate(date.getDate() - i)
                allDates.push(date.toISOString().split('T')[0])
              }
              
              // Initialize all dates with 0
              allDates.forEach(date => {
                downtimeByDate[date] = 0
              })
              
              // Add actual downtime data
              logs
                .filter(log => new Date(log.date) >= thirtyDaysAgo)
                .forEach(log => {
                  downtimeByDate[log.date] = (downtimeByDate[log.date] || 0) + log.downtimeHours
                })
              
              const chartData = Object.entries(downtimeByDate)
                .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
                .map(([date, value]) => ({ date, value }))
                .slice(-15) // Show last 15 days for better visibility
              
              return chartData.length > 0 ? chartData : [{ date: new Date().toISOString().split('T')[0], value: 0 }]
            })()}
        />
      </div>

      {/* Early Failure Indicators */}
      <div className="glass-panel p-6 rounded-2xl mb-8">
        <h2 className="text-2xl font-black text-white mb-6">Early Failure Indicators</h2>
        <div className="space-y-4">
          {machinesWithUpdatedHealth
            .filter(m => m.status !== 'Good')
            .map(machine => {
              const health = calculateHealthScore(machine.id, logs, machine)
              return (
                <div key={machine.id} className="p-4 bg-white/5 rounded-xl border-l-4 border-yellow-500">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-white font-bold">{machine.name}</h3>
                      <p className="text-slate-400 text-sm">{machine.type}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                      health.status === 'Attention' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {health.status}
                    </span>
                  </div>
                  <ul className="space-y-1">
                    {health.reasons.map((reason, idx) => (
                      <li key={idx} className="text-slate-300 text-sm flex items-start">
                        <span className="text-yellow-500 mr-2">•</span>
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          {machinesWithUpdatedHealth.filter(m => m.status !== 'Good').length === 0 && (
            <div className="text-center py-8">
              <svg className="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-slate-300 font-semibold">All machines operating normally</p>
              <p className="text-slate-500 text-sm mt-1">No issues detected</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center p-6 bg-accent-cyan/10 border border-accent-cyan/30 rounded-xl">
        <p className="text-accent-cyan text-sm">
          <strong>Note:</strong> Health scores are calculated using rule-based decision support logic based on maintenance history, downtime patterns, and cost trends. This is not a machine learning system.
        </p>
      </div>
    </div>
  )
}
