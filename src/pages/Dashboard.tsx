
import { useState } from 'react'
import {
  X,
  CalendarDays,
  ArrowUpRight,
  Leaf,
} from 'lucide-react'

import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import StatCard from '../components/StatCard'
import AnalyticsCharts from '../components/AnalyticsCharts'
import RecentActivity from '../components/RecentActivity'
import TaskManagement from '../components/TaskManagement'

import UsersPage from './Users'
import Projects from './Projects'
import Reports from './Reports'
import SettingsPage from './Settings'
import Day2ApiList from './Day2ApiList'
import Day3TypeScript from './Day3TypeScript'
import Day4ReusableUI from './Day4ReusableUI'

import { dashboardStats } from '../data/dashboardData'

interface DashboardProps {
  onLogout: () => void
  user: {
    id: string
    name: string
    email: string
    role: string
    status: string
  }
}

function Dashboard({ onLogout, user }: DashboardProps) {
  const [activeItem, setActiveItem] = useState('Home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavigation = (item: string) => {
    setActiveItem(item)
    setMobileMenuOpen(false)
  }

  const handleDashboardSummary = () => {
    setActiveItem('Home')
    setMobileMenuOpen(false)
  }

  const knownPages = [
    'Home',
    'Users',
    'Projects',
    'Reports',
    'Settings',
    'Day 2 API List',
    'Day 3 TypeScript',
    'Day 4 Reusable UI',
  ]

  return (
    <div className="min-h-screen bg-[#F3F6F0] font-sans text-[#142C23]">

      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] lg:block">
        <Sidebar
          activeItem={activeItem}
          onNavigate={handleNavigation}
          onLogout={onLogout}
        />
      </aside>

      {/* Mobile Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">

          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-[#061F19]/65 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          <aside className="absolute inset-y-0 left-0 z-10 w-[280px] shadow-2xl animate-[slideIn_250ms_ease-out]">

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-5 z-20 rounded-lg p-2 text-white transition-colors hover:bg-white/10"
            >
              <X size={21} />
            </button>

            <Sidebar
              activeItem={activeItem}
              onNavigate={handleNavigation}
              onLogout={onLogout}
            />
          </aside>
        </div>
      )}

      {/* Main Application */}
      <main className="min-h-screen min-w-0 lg:ml-[260px]">

        {/* Header */}
        <Header
          onMenuClick={() => setMobileMenuOpen(true)}
          onNavigate={handleNavigation}
          onLogout={onLogout}
          user={user}
        />

        {/* Main Content */}
        <div className="mx-auto w-full max-w-[1600px] px-4 py-7 sm:px-6 lg:px-9 lg:py-9">

          {/* Welcome Section */}
          <section className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div className="animate-[fadeIn_500ms_ease-out]">

              <div className="mb-2 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#318F78]" />

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#318F78]">
                  CleanTech Workspace
                </p>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[#142C23] sm:text-3xl lg:text-[34px]">
                {activeItem === 'Home'
                  ? 'Dashboard Overview'
                  : activeItem}
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#53685D]">
                Welcome back, {user.name}! Here's an overview of your workspace performance.
              </p>

            </div>

            {/* Dashboard Actions */}
            <div className="flex flex-wrap items-center gap-3">

              <button
                type="button"
                onClick={handleDashboardSummary}
                className="flex items-center gap-2 rounded-xl border border-[#DCE5DC] bg-white px-4 py-3 text-sm font-medium text-[#53685D] shadow-sm transition hover:border-[#318F78] hover:text-[#075B43]"
              >
                <CalendarDays size={17} className="text-[#318F78]" />
                Dashboard Summary
              </button>

              <div className="flex items-center gap-2 rounded-xl bg-[#075B43] px-4 py-3 text-sm font-semibold text-white shadow-sm">
                <Leaf size={17} />
                <span>CleanTech Admin</span>
              </div>

            </div>
          </section>

          {/* HOME DASHBOARD */}
          {activeItem === 'Home' && (
            <div className="space-y-9">

              {/* Performance Overview */}
              <section>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight text-[#142C23]">
                      Performance Overview
                    </h2>

                    <p className="mt-1 text-sm text-[#718078]">
                      Your important business metrics at a glance.
                    </p>
                  </div>

                  <span className="hidden items-center gap-1 text-xs font-semibold text-[#318F78] sm:flex">
                    <ArrowUpRight size={15} />
                    Dashboard Overview
                  </span>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {dashboardStats.map((stat, index) => (
                    <div
                      key={stat.id}
                      style={{
                        animation: 'fadeIn 500ms ease-out both',
                        animationDelay: `${index * 100}ms`,
                      }}
                    >
                      <StatCard
                        title={stat.title}
                        value={stat.value}
                        change={stat.change}
                        description={stat.description}
                        icon={stat.icon}
                        trend={stat.trend}
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* Analytics */}
              <section>
                <div className="mb-5">
                  <h2 className="text-lg font-bold tracking-tight text-[#142C23]">
                    Analytics Overview
                  </h2>

                  <p className="mt-1 text-sm text-[#718078]">
                    Monitor project performance and user growth.
                  </p>
                </div>

                <AnalyticsCharts />
              </section>

              {/* Recent Activity and Tasks */}
              <section>
                <div className="mb-5">
                  <h2 className="text-lg font-bold tracking-tight text-[#142C23]">
                    Workspace Overview
                  </h2>

                  <p className="mt-1 text-sm text-[#718078]">
                    Keep track of recent updates and pending work.
                  </p>
                </div>

                <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-2">
                  <RecentActivity />
                  <TaskManagement />
                </div>
              </section>

            </div>
          )}

          {/* USERS PAGE */}
          {activeItem === 'Users' && <UsersPage />}

          {/* PROJECTS PAGE */}
          {activeItem === 'Projects' && <Projects />}

          {/* REPORTS PAGE */}
          {activeItem === 'Reports' && <Reports />}

          {/* SETTINGS PAGE */}
          {activeItem === 'Settings' && <SettingsPage />}

          {/* DAY 2 API LIST PAGE */}
          {activeItem === 'Day 2 API List' && <Day2ApiList />}

          {/* DAY 3 TYPESCRIPT PAGE */}
          {activeItem === 'Day 3 TypeScript' && <Day3TypeScript />}

          {/* DAY 4 REUSABLE UI PAGE */}
          {activeItem === 'Day 4 Reusable UI' && <Day4ReusableUI />}

          {/* OTHER SECTIONS */}
          {!knownPages.includes(activeItem) && (
            <section className="rounded-2xl border border-[#DCE5DC] bg-white p-7 shadow-sm">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E3EEE5] text-[#075B43]">
                <Leaf size={27} />
              </div>

              <h2 className="mt-6 text-xl font-bold text-[#142C23]">
                {activeItem}
              </h2>

              <p className="mt-2 max-w-lg text-sm leading-7 text-[#53685D]">
                The {activeItem.toLowerCase()} section is under development.
              </p>

              <button
                type="button"
                onClick={handleDashboardSummary}
                className="mt-6 rounded-lg bg-[#075B43] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#064A37]"
              >
                Back to Dashboard
              </button>

            </section>
          )}

          {/* Footer */}
          <footer className="mt-12 flex flex-col justify-between gap-2 border-t border-[#DCE5DC] pt-6 text-xs text-[#718078] sm:flex-row sm:items-center">

            <p>
              © {new Date().getFullYear()} CleanTech. All rights reserved.
            </p>

            <p>
              Built for smarter, sustainable management.
            </p>

          </footer>

        </div>
      </main>
    </div>
  )
}

export default Dashboard
