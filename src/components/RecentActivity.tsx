
import {
  UserPlus,
  FolderPlus,
  CheckCircle2,
  FileText,
  Clock,
} from 'lucide-react'

const activities = [
  {
    id: 1,
    title: 'New user registered',
    description: 'Sarah Johnson joined the platform',
    time: '10 minutes ago',
    icon: UserPlus,
    iconColor: 'bg-emerald-50 text-emerald-700',
  },
  {
    id: 2,
    title: 'Project created',
    description: 'Green Energy Initiative was created',
    time: '35 minutes ago',
    icon: FolderPlus,
    iconColor: 'bg-blue-50 text-blue-700',
  },
  {
    id: 3,
    title: 'Task completed',
    description: 'Monthly sustainability report completed',
    time: '1 hour ago',
    icon: CheckCircle2,
    iconColor: 'bg-green-50 text-green-700',
  },
  {
    id: 4,
    title: 'New report generated',
    description: 'October performance report is ready',
    time: '2 hours ago',
    icon: FileText,
    iconColor: 'bg-amber-50 text-amber-700',
  },
]

function RecentActivity() {
  return (
    <section className="rounded-2xl border border-[#DCE5DC] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#142C23]">
            Recent Activity
          </h3>
          <p className="mt-1 text-sm text-[#718278]">
            Latest updates from your workspace
          </p>
        </div>

        <button
          type="button"
          className="text-sm font-semibold text-[#075B43] transition-colors hover:text-[#318F78]"
        >
          View all
        </button>
      </div>

      <div className="space-y-5">
        {activities.map((activity) => {
          const Icon = activity.icon

          return (
            <div key={activity.id} className="flex items-start gap-4">
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${activity.iconColor}`}>
                <Icon size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-[#142C23]">
                  {activity.title}
                </h4>

                <p className="mt-1 text-sm leading-5 text-[#718278]">
                  {activity.description}
                </p>

                <div className="mt-2 flex items-center gap-1.5 text-xs text-[#91A096]">
                  <Clock size={13} />
                  <span>{activity.time}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default RecentActivity
