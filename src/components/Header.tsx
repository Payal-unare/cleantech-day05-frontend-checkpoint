
import { useState } from 'react'
import {
  Search,
  Bell,
  Menu,
  ChevronDown,
  User,
  Settings,
  LogOut,
  CheckCheck,
  X,
  Leaf,
} from 'lucide-react'

interface UserData {
  id: string
  name: string
  email: string
  role: string
  status: string
}

interface HeaderProps {
  onMenuClick: () => void
  onNavigate: (item: string) => void
  onLogout: () => void
  user: UserData
}

const navigationItems = [
  'Home',
  'Users',
  'Projects',
  'Reports',
  'Settings',
]

function Header({
  onMenuClick,
  onNavigate,
  onLogout,
  user,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [notificationsRead, setNotificationsRead] = useState(false)

  const searchResults = navigationItems.filter((item) =>
    item.toLowerCase().includes(searchQuery.trim().toLowerCase())
  )

  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

  const handleSearchNavigation = (item: string) => {
    onNavigate(item)
    setSearchQuery('')
    setShowSearchResults(false)
  }

  const handleProfileNavigation = () => {
    onNavigate('Settings')
    setShowProfile(false)
  }

  return (
    <header className="relative z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-5 md:px-8">

      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Dashboard
          </h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            Welcome back! Here's your overview.
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2 sm:gap-3 md:gap-5">

        {/* Search */}
        <div className="relative hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 sm:flex">
          <Search size={17} className="shrink-0 text-slate-400" />

          <input
            type="search"
            placeholder="Search anything..."
            value={searchQuery}
            onFocus={() => setShowSearchResults(true)}
            onChange={(event) => {
              setSearchQuery(event.target.value)
              setShowSearchResults(true)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && searchResults.length > 0) {
                handleSearchNavigation(searchResults[0])
              }

              if (event.key === 'Escape') {
                setShowSearchResults(false)
              }
            }}
            aria-label="Search dashboard sections"
            aria-expanded={showSearchResults && searchQuery.length > 0}
            className="w-32 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 md:w-48"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setShowSearchResults(false)
              }}
              aria-label="Clear search"
              className="text-slate-400 hover:text-slate-700"
            >
              <X size={15} />
            </button>
          )}

          {showSearchResults && searchQuery.trim() && (
            <div className="absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
              <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Navigation results
              </p>

              {searchResults.length > 0 ? (
                searchResults.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleSearchNavigation(item)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    <Search size={15} />
                    {item}
                  </button>
                ))
              ) : (
                <p className="px-4 py-4 text-sm text-slate-500">
                  No matching dashboard section found.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowProfile(false)
              setShowSearchResults(false)
            }}
            aria-label="Notifications"
            aria-expanded={showNotifications}
            className="relative rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100"
          >
            <Bell size={21} />

            {!notificationsRead && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-3 w-[300px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl sm:w-[340px]">

              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
                <div>
                  <h3 className="font-bold text-slate-800">
                    Notifications
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    CleanTech workspace updates
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setNotificationsRead(true)}
                  className="flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900"
                >
                  <CheckCheck size={14} />
                  Mark read
                </button>
              </div>

              <div className="p-4">
                <div className="flex gap-3 rounded-lg bg-emerald-50 p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Leaf size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Welcome to CleanTech
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Your workspace is ready to manage.
                    </p>
                    <p className="mt-2 text-[11px] text-slate-400">
                      Sample notification
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs text-slate-400">
                  Live notifications will be connected to the backend later.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfile(!showProfile)
              setShowNotifications(false)
              setShowSearchResults(false)
            }}
            aria-label="Open user profile menu"
            aria-expanded={showProfile}
            className="flex items-center gap-2 rounded-xl border border-slate-200 p-1.5 transition-colors hover:border-emerald-300 hover:bg-slate-50 sm:gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">
              {initials || 'U'}
            </div>

            <div className="hidden max-w-32 text-left md:block">
              <p className="truncate text-sm font-semibold text-slate-800">
                {user.name}
              </p>
              <p className="truncate text-xs text-slate-500">
                {user.role}
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-slate-500 transition-transform md:block ${
                showProfile ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showProfile && (
            <div className="absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">

              <div className="border-b border-slate-100 px-4 py-4">
                <p className="truncate text-sm font-bold text-slate-800">
                  {user.name}
                </p>
                <p className="mt-1 truncate text-xs text-slate-500">
                  {user.email}
                </p>

                <span className="mt-3 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {user.role}
                </span>
              </div>

              <div className="p-2">
                <button
                  type="button"
                  onClick={handleProfileNavigation}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-700 transition hover:bg-slate-50"
                >
                  <User size={17} />
                  Profile & Settings
                </button>

                <button
                  type="button"
                  onClick={handleProfileNavigation}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-700 transition hover:bg-slate-50"
                >
                  <Settings size={17} />
                  Account Settings
                </button>

                <div className="my-2 border-t border-slate-100" />

                <button
                  type="button"
                  onClick={onLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                >
                  <LogOut size={17} />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
