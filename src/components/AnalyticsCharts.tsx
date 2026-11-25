
import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  BarChart,
  Bar,
} from 'recharts'

const performanceData = [
  { month: 'Jan', projects: 18, completed: 12 },
  { month: 'Feb', projects: 22, completed: 16 },
  { month: 'Mar', projects: 25, completed: 19 },
  { month: 'Apr', projects: 20, completed: 15 },
  { month: 'May', projects: 30, completed: 24 },
  { month: 'Jun', projects: 35, completed: 29 },
  { month: 'Jul', projects: 32, completed: 27 },
  { month: 'Aug', projects: 40, completed: 34 },
  { month: 'Sep', projects: 38, completed: 32 },
  { month: 'Oct', projects: 45, completed: 39 },
  { month: 'Nov', projects: 48, completed: 42 },
  { month: 'Dec', projects: 52, completed: 47 },
]

const userGrowthData = [
  { month: 'Jan', users: 420 },
  { month: 'Feb', users: 510 },
  { month: 'Mar', users: 580 },
  { month: 'Apr', users: 620 },
  { month: 'May', users: 710 },
  { month: 'Jun', users: 780 },
  { month: 'Jul', users: 850 },
  { month: 'Aug', users: 920 },
  { month: 'Sep', users: 1010 },
  { month: 'Oct', users: 1090 },
  { month: 'Nov', users: 1180 },
  { month: 'Dec', users: 1250 },
]

function AnalyticsCharts() {
  return (
    <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

      {/* Project Performance */}
      <div className="min-w-0 rounded-2xl border border-[#DCE5DC] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-[#142C23]">
            Project Performance
          </h3>
          <p className="mt-1 text-sm text-[#718278]">
            Monthly project activity and completion
          </p>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={performanceData}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid
                stroke="#E8EEE9"
                strokeDasharray="4 4"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fill: '#718278', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#718278', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #DCE5DC',
                  fontSize: '13px',
                }}
              />
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                wrapperStyle={{ fontSize: '12px', paddingTop: '15px' }}
              />
              <Line
                type="monotone"
                dataKey="projects"
                name="Total Projects"
                stroke="#075B43"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="completed"
                name="Completed Projects"
                stroke="#70B99D"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* User Growth */}
      <div className="min-w-0 rounded-2xl border border-[#DCE5DC] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-[#142C23]">
            User Growth
          </h3>
          <p className="mt-1 text-sm text-[#718278]">
            Monthly registered user growth
          </p>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={userGrowthData}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid
                stroke="#E8EEE9"
                strokeDasharray="4 4"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fill: '#718278', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#718278', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #DCE5DC',
                  fontSize: '13px',
                }}
              />
              <Bar
                dataKey="users"
                name="Registered Users"
                fill="#318F78"
                radius={[6, 6, 0, 0]}
                maxBarSize={34}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </section>
  )
}

export default AnalyticsCharts
