
import { useMemo, useState, type FormEvent } from 'react'
import {
  FolderKanban,
  Plus,
  Search,
  CalendarDays,
  Trash2,
  X,
  CheckCircle2,
  Clock3,
  CircleDashed,
  PauseCircle,
} from 'lucide-react'

type ProjectStatus = 'Planning' | 'In Progress' | 'Completed' | 'On Hold'

interface Project {
  id: number
  name: string
  description: string
  manager: string
  deadline: string
  status: ProjectStatus
  progress: number
}

const initialProjects: Project[] = [
  {
    id: 1,
    name: 'Green Energy Initiative',
    description: 'Developing sustainable energy solutions.',
    manager: 'Sarah Johnson',
    deadline: '2026-11-20',
    status: 'In Progress',
    progress: 65,
  },
  {
    id: 2,
    name: 'Waste Management System',
    description: 'Improving waste collection and recycling.',
    manager: 'Michael Brown',
    deadline: '2026-12-05',
    status: 'Planning',
    progress: 15,
  },
  {
    id: 3,
    name: 'Water Conservation',
    description: 'Monitoring and reducing water consumption.',
    manager: 'Emily Davis',
    deadline: '2026-10-30',
    status: 'Completed',
    progress: 100,
  },
  {
    id: 4,
    name: 'Solar Infrastructure',
    description: 'Expanding solar energy infrastructure.',
    manager: 'David Wilson',
    deadline: '2026-12-18',
    status: 'On Hold',
    progress: 40,
  },
]

const statusStyles: Record<ProjectStatus, string> = {
  Planning: 'bg-blue-50 text-blue-700',
  'In Progress': 'bg-emerald-50 text-emerald-700',
  Completed: 'bg-green-50 text-green-700',
  'On Hold': 'bg-amber-50 text-amber-700',
}

function Projects() {
  const [projects, setProjects] = useState(initialProjects)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [manager, setManager] = useState('')
  const [deadline, setDeadline] = useState('')
  const [status, setStatus] = useState<ProjectStatus>('Planning')

  const completed = projects.filter(p => p.status === 'Completed').length
  const inProgress = projects.filter(p => p.status === 'In Progress').length
  const onHold = projects.filter(p => p.status === 'On Hold').length

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.manager.toLowerCase().includes(search.toLowerCase())

      const matchesStatus =
        filter === 'All' || project.status === filter

      return matchesSearch && matchesStatus
    })
  }, [projects, search, filter])

  const addProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setProjects(current => [
      {
        id: Date.now(),
        name: name.trim(),
        description: description.trim(),
        manager: manager.trim(),
        deadline,
        status,
        progress: status === 'Completed' ? 100 : 0,
      },
      ...current,
    ])

    setName('')
    setDescription('')
    setManager('')
    setDeadline('')
    setStatus('Planning')
    setShowForm(false)
  }

  const updateStatus = (id: number, newStatus: ProjectStatus) => {
    setProjects(current =>
      current.map(project =>
        project.id === id
          ? {
              ...project,
              status: newStatus,
              progress:
                newStatus === 'Completed'
                  ? 100
                  : project.progress === 100
                    ? 0
                    : project.progress,
            }
          : project
      )
    )
  }

  const updateProgress = (id: number, progress: number) => {
    setProjects(current =>
      current.map(project =>
        project.id === id
          ? {
              ...project,
              progress,
              status: progress === 100 ? 'Completed' : project.status === 'Completed' ? 'In Progress' : project.status,
            }
          : project
      )
    )
  }

  const deleteProject = (id: number) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return

    setProjects(current => current.filter(project => project.id !== id))
  }

  const summaryCards = [
    { title: 'Total Projects', value: projects.length, icon: FolderKanban },
    { title: 'In Progress', value: inProgress, icon: Clock3 },
    { title: 'Completed', value: completed, icon: CheckCircle2 },
    { title: 'On Hold', value: onHold, icon: PauseCircle },
  ]

  return (
    <div className="space-y-7">

      {/* Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map(item => {
          const Icon = item.icon

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#DCE5DC] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#718078]">
                  {item.title}
                </p>

                <div className="rounded-xl bg-[#EAF3ED] p-2.5 text-[#075B43]">
                  <Icon size={20} />
                </div>
              </div>

              <h3 className="mt-4 text-3xl font-bold text-[#142C23]">
                {item.value}
              </h3>
            </div>
          )
        })}
      </section>

      {/* Project List */}
      <section className="overflow-hidden rounded-2xl border border-[#DCE5DC] bg-white shadow-sm">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#EDF1ED] p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-[#142C23]">
              All Projects
            </h2>
            <p className="mt-1 text-sm text-[#718078]">
              Create and monitor your workspace projects.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#075B43] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-[#064A37] active:scale-[0.98]"
          >
            <Plus size={18} />
            Add Project
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:p-6">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91A096]"
            />

            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search projects or managers..."
              className="h-12 w-full rounded-xl border border-[#DCE5DC] bg-[#FAFCF9] pl-11 pr-4 text-sm outline-none transition focus:border-[#318F78] focus:ring-2 focus:ring-[#318F78]/10"
            />
          </div>

          <select
            value={filter}
            onChange={event => setFilter(event.target.value)}
            className="h-12 rounded-xl border border-[#DCE5DC] bg-white px-4 text-sm outline-none focus:border-[#318F78]"
          >
            <option value="All">All Projects</option>
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>

        {/* Projects */}
        <div className="divide-y divide-[#EDF1ED]">
          {filteredProjects.map(project => (
            <article
              key={project.id}
              className="p-5 transition-colors hover:bg-[#FAFCF9] sm:p-6"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">

                <div className="flex min-w-0 gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3ED] text-[#075B43]">
                    <FolderKanban size={23} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-[#142C23]">
                      {project.name}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#718078]">
                      {project.description}
                    </p>

                    <p className="mt-2 text-xs text-[#53685D]">
                      Project Manager: <span className="font-semibold">{project.manager}</span>
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[project.status]}`}>
                        {project.status}
                      </span>

                      <span className="flex items-center gap-1.5 text-xs text-[#718078]">
                        <CalendarDays size={14} />
                        {new Date(`${project.deadline}T00:00:00`).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 lg:shrink-0">
                  <select
                    aria-label={`Update ${project.name} status`}
                    value={project.status}
                    onChange={event => updateStatus(project.id, event.target.value as ProjectStatus)}
                    className="h-10 min-w-0 flex-1 rounded-lg border border-[#DCE5DC] bg-white px-2 text-xs outline-none focus:border-[#318F78] sm:flex-none"
                  >
                    <option value="Planning">Planning</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => deleteProject(project.id)}
                    aria-label={`Delete ${project.name}`}
                    className="rounded-lg p-2.5 text-rose-600 transition hover:bg-rose-50"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#718078]">
                    Project Progress
                  </span>

                  <span className="text-xs font-bold text-[#075B43]">
                    {project.progress}%
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={project.progress}
                    onChange={event => updateProgress(project.id, Number(event.target.value))}
                    aria-label={`${project.name} progress`}
                    className="h-2 min-w-0 flex-1 cursor-pointer accent-[#075B43]"
                  />

                  <span className="w-10 text-right text-xs text-[#718078]">
                    {project.progress}%
                  </span>
                </div>
              </div>
            </article>
          ))}

          {filteredProjects.length === 0 && (
            <div className="px-6 py-14 text-center">
              <CircleDashed size={32} className="mx-auto text-[#91A096]" />
              <p className="mt-3 text-sm font-semibold text-[#142C23]">
                No projects found
              </p>
              <p className="mt-1 text-sm text-[#718078]">
                Try changing your search or filter.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-[#EDF1ED] px-6 py-4 text-xs text-[#718078]">
          Showing {filteredProjects.length} of {projects.length} projects
        </div>
      </section>

      {/* Add Project Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#061F19]/60 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#142C23]">
                  Create New Project
                </h3>
                <p className="mt-1 text-sm text-[#718078]">
                  Add the project details below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
                className="rounded-lg p-2 text-[#718078] transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addProject} className="space-y-4">

              <div>
                <label htmlFor="projectName" className="mb-2 block text-sm font-semibold text-[#142C23]">
                  Project Name
                </label>

                <input
                  id="projectName"
                  value={name}
                  onChange={event => setName(event.target.value)}
                  required
                  maxLength={80}
                  placeholder="Enter project name"
                  className="h-12 w-full rounded-xl border border-[#DCE5DC] px-4 text-sm outline-none focus:border-[#318F78]"
                />
              </div>

              <div>
                <label htmlFor="projectDescription" className="mb-2 block text-sm font-semibold text-[#142C23]">
                  Description
                </label>

                <textarea
                  id="projectDescription"
                  value={description}
                  onChange={event => setDescription(event.target.value)}
                  required
                  maxLength={300}
                  rows={3}
                  placeholder="Describe the project"
                  className="w-full resize-none rounded-xl border border-[#DCE5DC] p-4 text-sm outline-none focus:border-[#318F78]"
                />
              </div>

              <div>
                <label htmlFor="projectManager" className="mb-2 block text-sm font-semibold text-[#142C23]">
                  Project Manager
                </label>

                <input
                  id="projectManager"
                  value={manager}
                  onChange={event => setManager(event.target.value)}
                  required
                  placeholder="Enter manager name"
                  className="h-12 w-full rounded-xl border border-[#DCE5DC] px-4 text-sm outline-none focus:border-[#318F78]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="projectDeadline" className="mb-2 block text-sm font-semibold text-[#142C23]">
                    Deadline
                  </label>

                  <input
                    id="projectDeadline"
                    type="date"
                    value={deadline}
                    onChange={event => setDeadline(event.target.value)}
                    min="2026-11-08"
                    required
                    className="h-12 w-full rounded-xl border border-[#DCE5DC] px-3 text-sm outline-none focus:border-[#318F78]"
                  />
                </div>

                <div>
                  <label htmlFor="projectStatus" className="mb-2 block text-sm font-semibold text-[#142C23]">
                    Initial Status
                  </label>

                  <select
                    id="projectStatus"
                    value={status}
                    onChange={event => setStatus(event.target.value as ProjectStatus)}
                    className="h-12 w-full rounded-xl border border-[#DCE5DC] bg-white px-3 text-sm outline-none focus:border-[#318F78]"
                  >
                    <option value="Planning">Planning</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#075B43] text-sm font-semibold text-white transition hover:bg-[#064A37]"
              >
                <Plus size={18} />
                Create Project
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Projects
