export interface Machine {
  id: string
  name: string
  type: string
  status: 'Good' | 'Attention' | 'Critical'
  healthScore: number
  lastCheck: string
  nextService: string
  installationDate: string
  avgDailyUsage: number
}

export interface MaintenanceLog {
  id: string
  machineId: string
  machineName: string
  date: string
  issueType: 'Noise' | 'Heat' | 'Vibration' | 'Oil Leak' | 'Routine'
  actionTaken: string
  downtimeHours: number
  cost: number
}

export interface HealthScoreResult {
  score: number
  status: 'Good' | 'Attention' | 'Critical'
  reasons: string[]
}

// Calculate machine health score based on rule-based logic
export function calculateHealthScore(
  machineId: string,
  logs: MaintenanceLog[],
  machine: Machine
): HealthScoreResult {
  let score = 100
  const reasons: string[] = []

  // Get logs for this specific machine
  const machineLogs = logs.filter(log => log.machineId === machineId)

  // Rule 1: Check maintenance delay
  const lastCheckDate = new Date(machine.lastCheck)
  const daysSinceCheck = Math.floor((Date.now() - lastCheckDate.getTime()) / (1000 * 60 * 60 * 24))
  
  if (daysSinceCheck > 60) {
    score -= 30
    reasons.push(`No maintenance for ${daysSinceCheck} days`)
  } else if (daysSinceCheck > 30) {
    score -= 15
    reasons.push(`Maintenance overdue by ${daysSinceCheck - 30} days`)
  }

  // Rule 2: Check for repeated issues (last 90 days)
  const recentDate = new Date()
  recentDate.setDate(recentDate.getDate() - 90)
  const recentLogs = machineLogs.filter(log => new Date(log.date) >= recentDate)
  
  const issueCount: Record<string, number> = {}
  recentLogs.forEach(log => {
    issueCount[log.issueType] = (issueCount[log.issueType] || 0) + 1
  })

  Object.entries(issueCount).forEach(([issue, count]) => {
    if (count >= 3 && issue !== 'Routine') {
      score -= 20
      reasons.push(`Repeated ${issue} issues (${count} times)`)
    }
  })

  // Rule 3: Check total downtime (last 90 days)
  const totalDowntime = recentLogs.reduce((sum, log) => sum + log.downtimeHours, 0)
  
  if (totalDowntime > 48) {
    score -= 25
    reasons.push(`Excessive downtime: ${totalDowntime}h in 90 days`)
  } else if (totalDowntime > 24) {
    score -= 10
    reasons.push(`High downtime: ${totalDowntime}h in 90 days`)
  }

  // Rule 4: Check cost trend (last 90 days)
  const totalCost = recentLogs.reduce((sum, log) => sum + log.cost, 0)
  
  if (totalCost > 50000) {
    score -= 15
    reasons.push(`High maintenance cost: ₹${totalCost.toLocaleString()}`)
  } else if (totalCost > 30000) {
    score -= 5
    reasons.push(`Elevated costs: ₹${totalCost.toLocaleString()}`)
  }

  // Rule 5: Check if maintenance is routine vs. emergency
  const emergencyLogs = recentLogs.filter(log => log.issueType !== 'Routine')
  if (emergencyLogs.length > recentLogs.length * 0.6) {
    score -= 10
    reasons.push(`Too many emergency repairs: ${emergencyLogs.length}/${recentLogs.length}`)
  }

  // Ensure score is within bounds
  score = Math.max(0, Math.min(100, score))

  // Add positive feedback if score is still high
  if (score >= 80 && reasons.length === 0) {
    reasons.push('Well maintained, no issues detected')
  }

  // Determine status based on score
  let status: 'Good' | 'Attention' | 'Critical'
  if (score >= 70) {
    status = 'Good'
  } else if (score >= 40) {
    status = 'Attention'
  } else {
    status = 'Critical'
  }

  return { score, status, reasons }
}

// Mock data for machines
export const mockMachines: Machine[] = [
  {
    id: 'M001',
    name: 'CNC Lathe Alpha',
    type: 'CNC Machine',
    status: 'Good',
    healthScore: 92,
    lastCheck: '2026-01-10',
    nextService: '2026-02-10',
    installationDate: '2022-03-15',
    avgDailyUsage: 8
  },
  {
    id: 'M002',
    name: 'Press Machine Beta',
    type: 'Hydraulic Press',
    status: 'Attention',
    healthScore: 58,
    lastCheck: '2025-11-20',
    nextService: '2026-02-05',
    installationDate: '2021-07-22',
    avgDailyUsage: 10
  },
  {
    id: 'M003',
    name: 'Milling Unit Gamma',
    type: 'Milling Machine',
    status: 'Critical',
    healthScore: 34,
    lastCheck: '2025-10-15',
    nextService: '2026-01-01',
    installationDate: '2020-11-08',
    avgDailyUsage: 12
  },
  {
    id: 'M004',
    name: 'Grinding Machine Delta',
    type: 'Grinder',
    status: 'Good',
    healthScore: 85,
    lastCheck: '2026-01-08',
    nextService: '2026-02-08',
    installationDate: '2023-01-20',
    avgDailyUsage: 6
  },
  {
    id: 'M005',
    name: 'Welding Robot Epsilon',
    type: 'Robotic Welder',
    status: 'Good',
    healthScore: 88,
    lastCheck: '2026-01-12',
    nextService: '2026-02-12',
    installationDate: '2022-09-10',
    avgDailyUsage: 9
  }
]

// Mock data for maintenance logs
export const mockLogs: MaintenanceLog[] = [
  {
    id: 'L001',
    machineId: 'M001',
    machineName: 'CNC Lathe Alpha',
    date: '2026-01-30',
    issueType: 'Routine',
    actionTaken: 'Regular lubrication and belt inspection',
    downtimeHours: 2,
    cost: 1500
  },
  {
    id: 'L002',
    machineId: 'M002',
    machineName: 'Press Machine Beta',
    date: '2026-01-28',
    issueType: 'Oil Leak',
    actionTaken: 'Replaced hydraulic seals',
    downtimeHours: 8,
    cost: 8500
  },
  {
    id: 'L003',
    machineId: 'M003',
    machineName: 'Milling Unit Gamma',
    date: '2026-01-25',
    issueType: 'Vibration',
    actionTaken: 'Replaced worn bearings',
    downtimeHours: 12,
    cost: 15000
  },
  {
    id: 'L004',
    machineId: 'M003',
    machineName: 'Milling Unit Gamma',
    date: '2026-01-20',
    issueType: 'Noise',
    actionTaken: 'Tightened loose components',
    downtimeHours: 4,
    cost: 3000
  },
  {
    id: 'L005',
    machineId: 'M002',
    machineName: 'Press Machine Beta',
    date: '2026-01-18',
    issueType: 'Heat',
    actionTaken: 'Cleaned cooling system',
    downtimeHours: 6,
    cost: 5000
  },
  {
    id: 'L006',
    machineId: 'M004',
    machineName: 'Grinding Machine Delta',
    date: '2026-01-15',
    issueType: 'Routine',
    actionTaken: 'Wheel replacement and calibration',
    downtimeHours: 3,
    cost: 4000
  },
  {
    id: 'L007',
    machineId: 'M005',
    machineName: 'Welding Robot Epsilon',
    date: '2026-01-12',
    issueType: 'Routine',
    actionTaken: 'Software update and arm calibration',
    downtimeHours: 2,
    cost: 2000
  },
  {
    id: 'L008',
    machineId: 'M003',
    machineName: 'Milling Unit Gamma',
    date: '2026-01-10',
    issueType: 'Vibration',
    actionTaken: 'Inspected spindle alignment',
    downtimeHours: 10,
    cost: 12000
  },
  {
    id: 'L009',
    machineId: 'M001',
    machineName: 'CNC Lathe Alpha',
    date: '2026-01-08',
    issueType: 'Routine',
    actionTaken: 'Preventive maintenance check',
    downtimeHours: 1,
    cost: 1200
  },
  {
    id: 'L010',
    machineId: 'M002',
    machineName: 'Press Machine Beta',
    date: '2026-01-05',
    issueType: 'Heat',
    actionTaken: 'Replaced cooling fan',
    downtimeHours: 5,
    cost: 6500
  },
  {
    id: 'L011',
    machineId: 'M004',
    machineName: 'Grinding Machine Delta',
    date: '2025-12-28',
    issueType: 'Routine',
    actionTaken: 'Regular maintenance and cleaning',
    downtimeHours: 2,
    cost: 2500
  },
  {
    id: 'L012',
    machineId: 'M005',
    machineName: 'Welding Robot Epsilon',
    date: '2025-12-22',
    issueType: 'Routine',
    actionTaken: 'Electrode replacement',
    downtimeHours: 1,
    cost: 1800
  },
  {
    id: 'L013',
    machineId: 'M001',
    machineName: 'CNC Lathe Alpha',
    date: '2025-12-18',
    issueType: 'Routine',
    actionTaken: 'Tool calibration',
    downtimeHours: 2,
    cost: 1400
  },
  {
    id: 'L014',
    machineId: 'M003',
    machineName: 'Milling Unit Gamma',
    date: '2025-12-15',
    issueType: 'Noise',
    actionTaken: 'Bearing inspection and adjustment',
    downtimeHours: 6,
    cost: 8000
  },
  {
    id: 'L015',
    machineId: 'M002',
    machineName: 'Press Machine Beta',
    date: '2025-12-10',
    issueType: 'Oil Leak',
    actionTaken: 'Seal replacement and system check',
    downtimeHours: 7,
    cost: 9000
  }
]
