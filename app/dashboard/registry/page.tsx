'use client'

import { useState, useEffect } from 'react'
import { mockMachines } from '@/utils/mockData'
import type { Machine } from '@/utils/mockData'
import { exportToCSV, exportToJSON, importFromJSON } from '@/utils/exportData'

export default function RegistryPage() {
  const [machines, setMachines] = useState<Machine[]>([])
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    installationDate: '',
    lastCheck: '',
    avgDailyUsage: ''
  })

  useEffect(() => {
    const storedMachines = localStorage.getItem('machines')
    if (storedMachines) {
      setMachines(JSON.parse(storedMachines))
    } else {
      setMachines(mockMachines)
      localStorage.setItem('machines', JSON.stringify(mockMachines))
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Generate new machine ID
    const newId = `M${String(machines.length + 1).padStart(3, '0')}`
    
    // Calculate next service (30 days from last check)
    const lastCheckDate = new Date(formData.lastCheck)
    const nextServiceDate = new Date(lastCheckDate)
    nextServiceDate.setDate(nextServiceDate.getDate() + 30)

    const newMachine: Machine = {
      id: newId,
      name: formData.name,
      type: formData.type,
      status: 'Good',
      healthScore: 100,
      lastCheck: formData.lastCheck,
      nextService: nextServiceDate.toISOString().split('T')[0],
      installationDate: formData.installationDate,
      avgDailyUsage: Number(formData.avgDailyUsage)
    }

    const updatedMachines = [...machines, newMachine]
    setMachines(updatedMachines)
    localStorage.setItem('machines', JSON.stringify(updatedMachines))

    // Reset form
    setFormData({
      name: '',
      type: '',
      installationDate: '',
      lastCheck: '',
      avgDailyUsage: ''
    })
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this machine?')) {
      const updatedMachines = machines.filter(m => m.id !== id)
      setMachines(updatedMachines)
      localStorage.setItem('machines', JSON.stringify(updatedMachines))
    }
  }

  const machineTypes = [
    'CNC Machine',
    'Hydraulic Press',
    'Milling Machine',
    'Grinder',
    'Robotic Welder',
    'Lathe Machine',
    'Drilling Machine',
    'Injection Molding',
    'Other'
  ]

  // Filter and search machines
  const filteredMachines = machines.filter(machine => {
    const matchesSearch = machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         machine.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || machine.type === filterType
    return matchesSearch && matchesFilter
  })

  const handleExportCSV = () => {
    exportToCSV(machines, 'machine_registry')
  }

  const handleExportJSON = () => {
    exportToJSON(machines, 'machine_registry')
  }

  const handleImportJSON = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const data = await importFromJSON(file)
      if (data.length > 0) {
        setMachines(data)
        localStorage.setItem('machines', JSON.stringify(data))
        alert(`Successfully imported ${data.length} machines`)
      }
    } catch (error) {
      alert('Failed to import: ' + (error as Error).message)
    }
    e.target.value = ''
  }

  return (
    <div className="p-6 lg:p-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-black text-white mb-2">Machine Registry</h1>
            <p className="text-slate-400">Manage and track all production machines</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-6 py-3 bg-gradient-blue text-white rounded-xl font-bold hover:shadow-glow-blue transition-all transform hover:scale-105"
            >
              {showForm ? 'Cancel' : '+ Add Machine'}
            </button>
          </div>
        </div>

        {/* Search, Filter, and Export Controls */}
        <div className="glass-panel p-4 rounded-xl flex flex-wrap gap-4 items-center">
          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search machines..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500"
            />
          </div>

          {/* Filter */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 rounded-lg bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition"
          >
            <option value="all">All Types</option>
            {machineTypes.map(type => (
              <option key={type} value={type}>{type}</option>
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

          {/* Import Button */}
          <label className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg font-semibold transition-all cursor-pointer flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <span>Import</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportJSON}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Add Machine Form */}
      {showForm && (
        <div className="glass-panel p-6 rounded-2xl mb-8">
          <h2 className="text-2xl font-black text-white mb-6">Add New Machine</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Machine Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500"
                placeholder="e.g., CNC Lathe Alpha"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Machine Type *
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition"
                required
              >
                <option value="">Select type...</option>
                {machineTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Installation Date *
              </label>
              <input
                type="date"
                value={formData.installationDate}
                onChange={(e) => setFormData({...formData, installationDate: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Last Maintenance Date *
              </label>
              <input
                type="date"
                value={formData.lastCheck}
                onChange={(e) => setFormData({...formData, lastCheck: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Average Daily Usage (hours) *
              </label>
              <input
                type="number"
                min="0"
                max="24"
                step="0.5"
                value={formData.avgDailyUsage}
                onChange={(e) => setFormData({...formData, avgDailyUsage: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-card-dark border border-white/10 text-white focus:border-primary-blue focus:ring-0 outline-none transition placeholder-slate-500"
                placeholder="8"
                required
              />
            </div>

            <div className="md:col-span-2 flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setFormData({ name: '', type: '', installationDate: '', lastCheck: '', avgDailyUsage: '' })
                }}
                className="px-6 py-3 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-blue text-white rounded-xl font-bold hover:shadow-glow-blue transition-all transform hover:scale-105"
              >
                Add Machine
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Machine List */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-2xl font-black text-white mb-6">
          All Machines ({filteredMachines.length}{machines.length !== filteredMachines.length && ` of ${machines.length}`})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">ID</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Machine Name</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Type</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Installation Date</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Last Check</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Next Service</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Avg Usage</th>
                <th className="text-left py-4 px-4 text-slate-300 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMachines.map((machine) => (
                <tr key={machine.id} className="border-b border-white/5 hover:bg-white/5 transition">
                  <td className="py-4 px-4 text-slate-300 font-mono">{machine.id}</td>
                  <td className="py-4 px-4">
                    <p className="text-white font-semibold">{machine.name}</p>
                  </td>
                  <td className="py-4 px-4 text-slate-300">{machine.type}</td>
                  <td className="py-4 px-4 text-slate-300">{machine.installationDate}</td>
                  <td className="py-4 px-4 text-slate-300">{machine.lastCheck}</td>
                  <td className="py-4 px-4 text-slate-300">{machine.nextService}</td>
                  <td className="py-4 px-4 text-slate-300">{machine.avgDailyUsage}h/day</td>
                  <td className="py-4 px-4">
                    <button
                      onClick={() => handleDelete(machine.id)}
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

          {filteredMachines.length === 0 && machines.length > 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="text-slate-400 font-semibold">No machines match your search</p>
              <p className="text-slate-500 text-sm mt-1">Try different keywords or filters</p>
            </div>
          )}

          {machines.length === 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
              <p className="text-slate-400 font-semibold">No machines registered yet</p>
              <p className="text-slate-500 text-sm mt-1">Click "Add Machine" to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
