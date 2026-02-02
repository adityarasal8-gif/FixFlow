// Simple chart components for dashboard visualization

interface ChartData {
  label: string
  value: number
  color?: string
}

interface BarChartProps {
  data: ChartData[]
  title: string
  maxValue?: number
}

export function BarChart({ data, title, maxValue }: BarChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="text-xl font-black text-white mb-6">{title}</h3>
        <div className="text-center py-12">
          <p className="text-slate-400">No data available</p>
        </div>
      </div>
    )
  }

  const max = maxValue || Math.max(...data.map(d => d.value), 1)

  return (
    <div className="glass-panel p-6 rounded-2xl">
      <h3 className="text-xl font-black text-white mb-6">{title}</h3>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-300 font-semibold text-sm">{item.label}</span>
              <span className="text-white font-bold">₹{item.value.toLocaleString()}</span>
            </div>
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  item.color || 'bg-gradient-blue'
                }`}
                style={{ width: `${Math.max((item.value / max) * 100, 2)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

interface PieChartProps {
  data: ChartData[]
  title: string
}

export function PieChart({ data, title }: PieChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="text-xl font-black text-white mb-6">{title}</h3>
        <div className="text-center py-12">
          <p className="text-slate-400">No data available</p>
        </div>
      </div>
    )
  }

  const total = data.reduce((sum, item) => sum + item.value, 0)
  
  if (total === 0) {
    return (
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="text-xl font-black text-white mb-6">{title}</h3>
        <div className="text-center py-12">
          <p className="text-slate-400">No data available</p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="glass-panel p-6 rounded-2xl">
      <h3 className="text-xl font-black text-white mb-6">{title}</h3>
      <div className="flex items-center justify-center mb-6">
        {/* Simple donut representation */}
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 100 100" className="transform -rotate-90">
            {data.map((item, index) => {
              const percentage = (item.value / total) * 100
              const previousPercentages = data
                .slice(0, index)
                .reduce((sum, d) => sum + (d.value / total) * 100, 0)
              
              return (
                <circle
                  key={index}
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke={item.color || `hsl(${index * 60}, 70%, 60%)`}
                  strokeWidth="20"
                  strokeDasharray={`${percentage * 2.51} ${251.2 - percentage * 2.51}`}
                  strokeDashoffset={-previousPercentages * 2.51}
                  className="transition-all duration-500"
                />
              )
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-3xl font-black text-white">{total}</p>
              <p className="text-slate-400 text-xs">Total</p>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color || `hsl(${index * 60}, 70%, 60%)` }}
              />
              <span className="text-slate-300 text-sm">{item.label}</span>
            </div>
            <span className="text-white font-bold text-sm">
              {item.value} ({Math.round((item.value / total) * 100)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

interface LineChartProps {
  data: { date: string; value: number }[]
  title: string
}

export function LineChart({ data, title }: LineChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="text-xl font-black text-white mb-6">{title}</h3>
        <div className="text-center py-12">
          <p className="text-slate-400">No data available</p>
        </div>
      </div>
    )
  }

  const maxValue = Math.max(...data.map(d => d.value), 1)

  return (
    <div className="glass-panel p-6 rounded-2xl">
      <h3 className="text-xl font-black text-white mb-6">{title}</h3>
      <div className="h-64 flex items-end justify-between gap-1">
        {data.map((item, index) => {
          const heightPercent = maxValue > 0 ? (item.value / maxValue) * 100 : 0
          return (
            <div key={index} className="flex-1 flex flex-col items-center group">
              <div className="w-full flex items-end justify-center mb-2" style={{ height: '240px' }}>
                <div
                  className="w-full bg-gradient-blue rounded-t-lg transition-all duration-500 hover:opacity-80 cursor-pointer relative"
                  style={{ height: item.value > 0 ? `${Math.max(heightPercent, 5)}%` : '2px' }}
                  title={`${item.date}: ${item.value}h`}
                >
                  {item.value > 0 && (
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800 px-2 py-1 rounded text-xs text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                      {item.value}h
                    </div>
                  )}
                </div>
              </div>
              <p className="text-slate-400 text-xs text-center truncate w-full">
                {item.date.split('-').slice(1).join('/')}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
