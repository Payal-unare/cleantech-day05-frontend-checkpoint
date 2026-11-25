
import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  change: string
  description: string
  icon: LucideIcon
  trend: 'up' | 'down'
}

function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  trend,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className="rounded-lg bg-emerald-50 p-2">
          <Icon size={20} className="text-emerald-700" />
        </div>
      </div>

      <div className="mt-5">
        <h2 className="text-3xl font-bold text-slate-900">
          {value}
        </h2>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-md px-2 py-1 text-xs font-semibold ${
              trend === 'up'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-rose-50 text-rose-700'
            }`}
          >
            {change}
          </span>

          <p className="text-xs text-slate-500">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default StatCard
