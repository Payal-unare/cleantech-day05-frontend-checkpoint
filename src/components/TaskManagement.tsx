
import { useState } from 'react'
import { CalendarDays, CheckCircle2, Circle } from 'lucide-react'

interface Task {
  id: number
  title: string
  project: string
  deadline: string
  priority: 'High' | 'Medium' | 'Low'
  completed: boolean
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Complete monthly performance report',
    project: 'Administration',
    deadline: 'Nov 12, 2026',
    priority: 'High',
    completed: false,
  },
  {
    id: 2,
    title: 'Review user registration requests',
    project: 'User Management',
    deadline: 'Nov 14, 2026',
    priority: 'Medium',
    completed: false,
  },
  {
    id: 3,
    title: 'Update sustainability project data',
    project: 'Green Energy',
    deadline: 'Nov 16, 2026',
    priority: 'Low',
    completed: true,
  },
  {
    id: 4,
    title: 'Prepare project progress summary',
    project: 'Project Management',
    deadline: 'Nov 18, 2026',
    priority: 'High',
    completed: false,
  },
]

function TaskManagement() {
  const [tasks, setTasks] = useState(initialTasks)

  const toggleTask = (id: number) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  const completedTasks = tasks.filter((task) => task.completed).length
  const progress = Math.round((completedTasks / tasks.length) * 100)

  const priorityStyles = {
    High: 'bg-rose-50 text-rose-700',
    Medium: 'bg-amber-50 text-amber-700',
    Low: 'bg-emerald-50 text-emerald-700',
  }

  return (
    <section className="rounded-2xl border border-[#DCE5DC] bg-white p-5 shadow-sm sm:p-6">

      {/* Heading */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#142C23]">
            Task Management
          </h3>
          <p className="mt-1 text-sm text-[#718278]">
            Track and manage your team's tasks
          </p>
        </div>

        <span className="rounded-lg bg-[#EAF3ED] px-3 py-2 text-xs font-semibold text-[#075B43]">
          {completedTasks}/{tasks.length} Completed
        </span>
      </div>

      {/* Progress */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-[#53685D]">
            Overall progress
          </span>
          <span className="font-bold text-[#075B43]">
            {progress}%
          </span>
        </div>

        <div
          className="h-2 overflow-hidden rounded-full bg-[#E8EEE9]"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Task completion progress"
        >
          <div
            className="h-full rounded-full bg-[#318F78] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Task list */}
      <div className="mt-6 divide-y divide-[#EDF1ED]">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-start gap-3">
              <button
                type="button"
                onClick={() => toggleTask(task.id)}
                aria-label={
                  task.completed
                    ? `Mark ${task.title} as incomplete`
                    : `Mark ${task.title} as complete`
                }
                className="mt-0.5 shrink-0 text-[#318F78] transition-transform hover:scale-110"
              >
                {task.completed ? (
                  <CheckCircle2 size={21} />
                ) : (
                  <Circle size={21} />
                )}
              </button>

              <div className="min-w-0">
                <p
                  className={`text-sm font-semibold ${
                    task.completed
                      ? 'text-[#91A096] line-through'
                      : 'text-[#142C23]'
                  }`}
                >
                  {task.title}
                </p>

                <p className="mt-1 text-xs text-[#91A096]">
                  {task.project}
                </p>

                <div className="mt-2 flex items-center gap-1.5 text-xs text-[#718278] sm:hidden">
                  <CalendarDays size={13} />
                  {task.deadline}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3 pl-8 sm:pl-0">
              <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${priorityStyles[task.priority]}`}>
                {task.priority}
              </span>

              <span className="hidden min-w-[105px] items-center gap-1.5 text-xs text-[#718278] sm:flex">
                <CalendarDays size={14} />
                {task.deadline}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TaskManagement
