import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { dayjs } from '@/lib/date'
import type { DailyStats } from '@/types/openapi'

interface Clicks7DaysChartProps {
  data: DailyStats[]
}

const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#c084fc', '#d946ef', '#e879f9', '#f0abfc']

export function Clicks7DaysChart({ data }: Readonly<Clicks7DaysChartProps>) {
  const formattedData = data.map((item) => ({
    ...item,
    day: dayjs(item.day).format('DD/MM'),
  }))

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/95 backdrop-blur-sm border-2 border-purple-500/50 rounded-xl p-4 shadow-2xl shadow-purple-500/20">
          <p className="text-slate-200 font-semibold mb-2 text-sm">{label}</p>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
            <p className="text-purple-300 font-bold text-lg">
              {payload[0].value} {payload[0].value === 1 ? 'clique' : 'cliques'}
            </p>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart
        data={formattedData}
        margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
      >
        <defs>
          {COLORS.map((color, index) => (
            <linearGradient key={index} id={`gradient${index}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.9} />
              <stop offset="100%" stopColor={color} stopOpacity={0.6} />
            </linearGradient>
          ))}
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#475569"
          opacity={0.2}
          vertical={false}
        />
        <XAxis
          dataKey="day"
          stroke="#94a3b8"
          tick={{ fill: '#cbd5e1', fontSize: 13 }}
          tickLine={{ stroke: '#475569' }}
          axisLine={{ stroke: '#475569' }}
        />
        <YAxis
          stroke="#94a3b8"
          tick={{ fill: '#cbd5e1', fontSize: 13 }}
          tickLine={{ stroke: '#475569' }}
          axisLine={{ stroke: '#475569' }}
          allowDecimals={false}
        />
        <Tooltip
          content={<CustomTooltip />}
          cursor={{ fill: 'rgba(139, 92, 246, 0.1)', radius: 8 }}
        />
        <Bar
          dataKey="clicks"
          radius={[10, 10, 0, 0]}
          maxBarSize={70}
          animationDuration={800}
          animationBegin={0}
        >
          {formattedData.map((_entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={`url(#gradient${index % COLORS.length})`}
              filter="url(#glow)"
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}