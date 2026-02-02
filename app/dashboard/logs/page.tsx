'use client'

import { useState, useEffect } from 'react'
import { mockLogs } from '@/utils/mockData'
import type { MaintenanceLog, Machine } from '@/utils/mockData'
import { exportToCSV, exportToJSON, importFromJSON } from '@/utils/exportData'

export default function LogsPage() {
  const [logs, setLogs] = useState<MaintenanceLog[]>([])
  const [machines, setMachines] = useState<Machine[]>([])
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterIssueType, setFilterIssueType] = useState('all')
  const [filterMachine, setFilterMachine] = useState('all')
  const [formData, setFormData] = useState({
    machineId: '',
    date: new Date().toISOString().split('T')[0],
    issueType: '',
    actionTaken: '',
    downtimeHours: '',
    cost: ''
  })

  useEffect(() => {
    const storedLogs = localStorage.getItem('maintenanceLogs')
    const storedMachines = localStorage.getItem('machines')

    if (storedLogs) {
      setLogs(JSON.parse(storedLogs))
    } else {
      setLogs(mockLogs)
      localStorage.setItem('maintenanceLogs', JSON.stringify(mockLogs))
    }

    if (storedMachines) {
      setMachines(JSON.parse(storedMachines))
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const selectedMachine = machines.find(m => m.id === formData.machineId)
    if (!selectedMachine) return

    const newLog: MaintenanceLog = {
      id: `L${String(logs.length + 1).padStart(3, '0')}`,
      machineId: formData.machineId,
      machineName: selectedMachine.name,
      date: formData.date,
      issueType: formData.issueType as any,
      actionTaken: formData.actionTaken,
      downtimeHours: Number(formData.downtimeHours),
      cost: Number(formData.cost)
    }

    const updatedLogs = [newLog, ...logs]
    setLogs(updatedLogs)
    localStorage.setItem('maintenanceLogs', JSON.stringify(updatedLogs))

    // Update machine's last check date
    const updatedMachines = machines.map(m => {
      if (m.id === formData.machineId) {
        const nextService = new Date(formData.date)
        nextService.setDate(nextService.getDate() + 30)
        return {
          ...m,
          lastCheck: formData.date,
          nextService: nextService.toISOString().split('T')[0]
        }
      }
      return m
    })
    setMachines(updatedMachines)
    localStorage.setItem('machines', JSON.stringify(updatedMachines))

    // Reset form
    setFormData({
      machineId: '',
      date: new Date().toISOString().split('T')[0],
      issueType: '',
      actionTaken: '',
      downtimeHours: '',
      cost: ''
    })
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this log entry?')) {
      const updatedLogs = logs.filter(l => l.id !== id)
      setLogs(updatedLogs)
      localStorage.setItem('maintenanceLogs', JSON.stringify(updatedLogs))
    }
  }

  const issueTypes = ['Noise', 'Heat', 'Vibration', 'Oil Leak', 'Routine']

  // Sort logs by date (newest first)
  const sortedLogs = [...logs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  // Filter logs
  const filteredLogs = sortedLogs.filter(log => {
    const matchesSearch = log.machineName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.actionTaken.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.machineId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesIssueType = filterIssueType === 'all' || log.issueType === filterIssueType
    const matchesMachine = filterMachine === 'all' || log.machineId === filterMachine
    return matchesSearch && matchesIssueType && matchesMachine
  })

  // Calculate statistics
  const totalCost = logs.reduce((sum, log) => sum + log.cost, 0)
  const totalDowntime = logs.reduce((sum, log) => sum + log.downtimeHours, 0)
  const emergencyLogs = logs.filter(log => log.issueType !== 'Routine').length

  const handleExportCSV = () => {
    exportToCSV(logs, 'maintenance_logs')
  }

  const handleExportJSON = () => {
    exportToJSON(logs, 'maintenance_logs')
  }

  return (
    <div className="p-6 lg:p-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-black text-white mb-2">Maintenance Logs</h1>
            <p className="text-slate-400">Record and track all maintenance activities</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-gradient-blue text-white rounded-xl font-bold hover:shadow-glow-blue transition-all transform hover:scale-105"
          >
            {showForm ? 'Cancel' : '+ Log Maintenance'}
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="glass-panel p-4 rounded-xl">
            <p className="text-slate-400 text-sm mb-1">Total Logs</p>
            <p className="text-2xl font-black text-white">{logs.length}</p>
          </div>
          <div className="glass-panel p-4 rounded-xl">
            <p className="text-slate-400 text-sm mb-1">Emergency Repairs</p>
            <p className="text-2xl font-black text-white">{emergencyLogs}</p>
          </div>
          <div className="glass-panel p-4 rounded-xl">
            <p className="text-slate-400 text-sm mb-1">Total Downtime</p>
            <p className="text-2xl font-black text-white">{totalDowntime}h</p>
          </div>
          <div className="glass-panel p-4 rounded-xl">
            <p className="text-slate-400 text-sm mb-1">Total Cost</p>
            <p className="text-2xl font-black text-white">₹{totalCost.toLocaleString()}</p>
          </div>
        </div>

        {/* Search and Filter Controls */}
        <div className="glass-panel p-4 rounded-xl flex flex-wrap gap-4 items-center mt-6">
          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500"
            />
          </div>

          {/* Issue Type Filter */}
          <select
            value={filterIssueType}
            onChange={(e) => setFilterIssueType(e.target.value)}
            className="px-4 py-2 rounded-lg bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition"
          >
            <option value="all">All Issue Types</option>
            {issueTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          {/* Machine Filter */}
          <select
            value={filterMachine}
            onChange={(e) => setFilterMachine(e.target.value)}
            className="px-4 py-2 rounded-lg bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition"
          >
            <option value="all">All Machines</option>
            {machines.map(machine => (
              <option key={machine.id} value={machine.id}>
                {machine.id} - {machine.name}
              </option>
            ))}
          </select>

          {/* Export Buttons */}
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg font-semibold transition-all flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>CSV</span>
          </button>

          <button
            onClick={handleExportJSON}
            className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg font-semibold transition-all flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>JSON</span>
          </button>
        </div>
      </div>

      {/* Add Log Form */}
      {showForm && (
        <div className="glass-panel p-6 rounded-2xl mb-8">
          <h2 className="text-2xl font-black text-white mb-6">Record Maintenance Activity</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Machine *
              </label>
              <select
                value={formData.machineId}
                onChange={(e) => setFormData({...formData, machineId: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition"
                required
              >
                <option value="">Select machine...</option>
                {machines.map(machine => (
                  <option key={machine.id} value={machine.id}>
                    {machine.id} - {machine.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Issue Type *
              </label>
              <select
                value={formData.issueType}
                onChange={(e) => setFormData({...formData, issueType: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition"
                required
              >
                <option value="">Select issue type...</option>
                {issueTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Downtime (hours) *
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={formData.downtimeHours}
                onChange={(e) => setFormData({...formData, downtimeHours: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500"
                placeholder="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Cost (₹) *
              </label>
              <input
                type="number"
                min="0"
                step="100"
                value={formData.cost}
                onChange={(e) => setFormData({...formData, cost: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500"
                placeholder="0"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Action Taken *
              </label>
              <textarea
                value={formData.actionTaken}
                onChange={(e) => setFormData({...formData, actionTaken: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500 h-24 resize-none"
                placeholder="Describe the maintenance action performed..."
                required
              />
            </div>

            <div className="md:col-span-2 flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setFormData({ machineId: '', date: new Date().toISOString().split('T')[0], issueType: '', actionTaken: '', downtimeHours: '', cost: '' })
                }}
                className="px-6 py-3 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-blue text-white rounded-xl font-bold hover:shadow-glow-blue transition-all transform hover:scale-105"
              >
                Save Log Entry
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Logs Table */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-2xl font-black text-white mb-6">Maintenance History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Date</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Machine</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Issue Type</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Action Taken</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Downtime</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Cost</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} className="border-b border-white/5 hover:bg-white/5 transition">
                  <td className="py-4 px-4 text-slate-300">{log.date}</td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-white font-semibold">{log.machineName}</p>
                      <p className="text-slate-500 text-sm">{log.machineId}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                      log.issueType === 'Routine' ? 'bg-green-500/20 text-green-400' :
                      log.issueType === 'Noise' ? 'bg-yellow-500/20 text-yellow-400' :
                      log.issueType === 'Heat' ? 'bg-orange-500/20 text-orange-400' :
                      log.issueType === 'Vibration' ? 'bg-red-500/20 text-red-400' :
                      'bg-purple-500/20 text-purple-400'
                    }`}>
                      {log.issueType}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-300 max-w-xs truncate">{log.actionTaken}</td>
                  <td className="py-4 px-4 text-slate-300">{log.downtimeHours}h</td>
                  <td className="py-4 px-4 text-slate-300">₹{log.cost.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <button
                      onClick={() => handleDelete(log.id)}
                      className="text-red-400 hover:text-red-300 transition"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLogs.length === 0 && logs.length > 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="text-slate-400 font-semibold">No logs match your filters</p>
              <p className="text-slate-500 text-sm mt-1">Try different search terms or filters</p>
            </div>
          )}

          {logs.length === 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-slate-400 font-semibold">No maintenance logs yet</p>
              <p className="text-slate-500 text-sm mt-1">Click "Log Maintenance" to record activities</p>
            </div>
          )}
        </div>
      </div>

      {/* Important Note */}
      <div className="mt-6 p-6 bg-accent-purple/10 border border-accent-purple/30 rounded-xl">
        <div className="flex items-start space-x-4">
          <svg className="w-6 h-6 text-accent-purple flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 className="text-accent-purple font-bold mb-2">Important: Data-Driven Decision Support</h3>
            <p className="text-slate-300 text-sm">
              Logging maintenance activities accurately is critical. The system uses this data to calculate machine health scores using rule-based logic. Regular logging of downtime, costs, and issue patterns helps identify machines at risk and prevents unexpected failures.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
