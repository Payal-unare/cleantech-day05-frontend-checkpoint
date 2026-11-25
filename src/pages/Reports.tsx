
import { useMemo, useState } from 'react'
import {
  FileText,
  Download,
  Search,
  Plus,
  CalendarDays,
  CheckCircle2,
  Clock3,
  X,
} from 'lucide-react'

type ReportStatus = 'Ready' | 'Processing'

interface Report {
  id: number
  name: string
  category: string
  date: string
  status: ReportStatus
  createdBy: string
}

const initialReports: Report[] = [
  {
    id: 1,
    name: 'Monthly Performance Report',
    category: 'Performance',
    date: '2026-11-05',
    status: 'Ready',
    createdBy: 'Admin',
  },
  {
    id: 2,
    name: 'User Activity Report',
    category: 'Users',
    date: '2026-11-03',
    status: 'Ready',
    createdBy: 'Admin',
  },
  {
    id: 3,
    name: 'Project Progress Report',
    category: 'Projects',
    date: '2026-11-01',
    status: 'Processing',
    createdBy: 'Manager',
  },
  {
    id: 4,
    name: 'Quarterly Summary',
    category: 'Performance',
    date: '2026-10-28',
    status: 'Ready',
    createdBy: 'Admin',
  },
]

function Reports() {
  const [reports, setReports] = useState(initialReports)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [reportName, setReportName] = useState('')
  const [reportCategory, setReportCategory] = useState('Performance')

  const readyCount = reports.filter(
    report => report.status === 'Ready'
  ).length

  const processingCount = reports.length - readyCount

  const filteredReports = useMemo(() => {
    return reports.filter(report => {
      const matchesSearch = report.name
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesCategory =
        category === 'All' || report.category === category

      return matchesSearch && matchesCategory
    })
  }, [reports, search, category])

  const downloadReport = (report: Report) => {
    const headers = ['Report Name', 'Category', 'Date', 'Status', 'Created By']

    const values = [
      report.name,
      report.category,
      report.date,
      report.status,
      report.createdBy,
    ]

    const csv = [
      headers,
      values.map(value => `"${value.replace(/"/g, '""')}"`),
    ]
      .map(row => row.join(','))
      .join('\n')

    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `${report.name.replace(/[^a-z0-9]/gi, '_')}.csv`

    document.body.appendChild(link)
    link.click()
    link.remove()

    URL.revokeObjectURL(url)
  }

  const generateReport = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const newReport: Report = {
      id: Date.now(),
      name: reportName.trim(),
      category: reportCategory,
      date: new Date().toISOString().slice(0, 10),
      status: 'Ready',
      createdBy: 'Admin',
    }

    setReports(current => [newReport, ...current])
    setReportName('')
    setReportCategory('Performance')
    setShowForm(false)
  }

  const summaryCards = [
    {
      title: 'Total Reports',
      value: reports.length,
      icon: FileText,
    },
    {
      title: 'Ready Reports',
      value: readyCount,
      icon: CheckCircle2,
    },
    {
      title: 'Processing',
      value: processingCount,
      icon: Clock3,
    },
  ]

  return (
    <div className="space-y-7">

      {/* Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {summaryCards.map(item => {
          const Icon = item.icon

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#DCE5DC] bg-white p-5 shadow-sm"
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

      {/* Reports Table */}
      <section className="overflow-hidden rounded-2xl border border-[#DCE5DC] bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-4 border-b border-[#EDF1ED] p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-[#142C23]">
              All Reports
            </h2>
            <p className="mt-1 text-sm text-[#718078]">
              View and download your workspace reports.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#075B43] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#064A37]"
          >
            <Plus size={18} />
            Generate Report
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
              placeholder="Search reports..."
              className="h-12 w-full rounded-xl border border-[#DCE5DC] bg-[#FAFCF9] pl-11 pr-4 text-sm outline-none focus:border-[#318F78]"
            />
          </div>

          <select
            value={category}
            onChange={event => setCategory(event.target.value)}
            className="h-12 rounded-xl border border-[#DCE5DC] bg-white px-4 text-sm outline-none focus:border-[#318F78]"
          >
            <option value="All">All Categories</option>
            <option value="Performance">Performance</option>
            <option value="Users">Users</option>
            <option value="Projects">Projects</option>
          </select>
        </div>

        {/* Report List */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-[#F5F8F4] text-xs uppercase tracking-wider text-[#718078]">
              <tr>
                <th className="px-6 py-4 font-semibold">Report</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#EDF1ED]">
              {filteredReports.map(report => (
                <tr
                  key={report.id}
                  className="transition-colors hover:bg-[#FAFCF9]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-[#EAF3ED] p-2 text-[#075B43]">
                        <FileText size={19} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#142C23]">
                          {report.name}
                        </p>
                        <p className="mt-1 text-xs text-[#91A096]">
                          By {report.createdBy}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-[#53685D]">
                    {report.category}
                  </td>

                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-xs text-[#718078]">
                      <CalendarDays size={14} />
                      {new Date(`${report.date}T00:00:00`).toLocaleDateString('en-IN')}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      report.status === 'Ready'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}>
                      {report.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      disabled={report.status !== 'Ready'}
                      onClick={() => downloadReport(report)}
                      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#075B43] transition hover:bg-[#EAF3ED] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Download size={16} />
                      Download
                    </button>
                  </td>
                </tr>
              ))}

              {filteredReports.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-sm text-[#718078]"
                  >
                    No reports found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#EDF1ED] px-6 py-4 text-xs text-[#718078]">
          Showing {filteredReports.length} of {reports.length} reports
        </div>
      </section>

      {/* Generate Report Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#061F19]/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#142C23]">
                  Generate Report
                </h3>
                <p className="mt-1 text-sm text-[#718078]">
                  Create a new report entry.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
                className="rounded-lg p-2 text-[#718078] hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={generateReport} className="space-y-4">
              <div>
                <label
                  htmlFor="reportName"
                  className="mb-2 block text-sm font-semibold text-[#142C23]"
                >
                  Report Name
                </label>

                <input
                  id="reportName"
                  value={reportName}
                  onChange={event => setReportName(event.target.value)}
                  required
                  maxLength={100}
                  placeholder="Enter report name"
                  className="h-12 w-full rounded-xl border border-[#DCE5DC] px-4 text-sm outline-none focus:border-[#318F78]"
                />
              </div>

              <div>
                <label
                  htmlFor="reportCategory"
                  className="mb-2 block text-sm font-semibold text-[#142C23]"
                >
                  Category
                </label>

                <select
                  id="reportCategory"
                  value={reportCategory}
                  onChange={event => setReportCategory(event.target.value)}
                  className="h-12 w-full rounded-xl border border-[#DCE5DC] bg-white px-4 text-sm outline-none focus:border-[#318F78]"
                >
                  <option value="Performance">Performance</option>
                  <option value="Users">Users</option>
                  <option value="Projects">Projects</option>
                </select>
              </div>

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#075B43] text-sm font-semibold text-white transition hover:bg-[#064A37]"
              >
                <Plus size={18} />
                Create Report
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Reports
