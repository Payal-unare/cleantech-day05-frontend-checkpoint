
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  ChartNoAxesCombined,
  Settings,
  Leaf,
  LogOut,
  ListChecks,
} from 'lucide-react'

interface SidebarProps {
  activeItem: string
  onNavigate: (item: string) => void
  onLogout: () => void
}

const navigationItems = [
  { label: 'Home', icon: LayoutDashboard },
  { label: 'Users', icon: Users },
  { label: 'Projects', icon: FolderKanban },
  { label: 'Reports', icon: ChartNoAxesCombined },
  { label: 'Settings', icon: Settings },
  { label: 'Day 2 API List', icon: ListChecks },
  { label: 'Day 3 TypeScript', icon: ListChecks },
  { label: 'Day 4 Reusable UI', icon: ListChecks },
]

function Sidebar({
  activeItem,
  onNavigate,
  onLogout,
}: SidebarProps) {
  return (
    <aside className="flex h-full w-64 shrink-0 flex-col bg-[#061F19] text-white">

      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        <div className="rounded-xl bg-[#318F78] p-2.5 shadow-lg shadow-black/10">
          <Leaf size={22} strokeWidth={2.2} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight">
            CleanTech
          </h1>
          <p className="mt-0.5 text-xs font-medium tracking-wide text-[#A8C9B8]">
            ADMIN PORTAL
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-7">
        <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#83A99A]">
          Main Menu
        </p>

        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = activeItem === item.label

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.label)}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#174D3C] text-white shadow-md shadow-black/10'
                    : 'text-[#B7CEC3] hover:bg-white/8 hover:text-white'
                }`}
              >
                <Icon
                  size={19}
                  strokeWidth={isActive ? 2.3 : 1.8}
                  className={`transition-transform duration-200 ${
                    isActive
                      ? 'text-[#8ED0B5]'
                      : 'text-[#91B2A3] group-hover:scale-110 group-hover:text-white'
                  }`}
                />

                <span>{item.label}</span>

                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#8ED0B5]" />
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="border-t border-white/10 p-4">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#B7CEC3] transition-all duration-200 hover:bg-rose-500/10 hover:text-rose-300"
        >
          <LogOut size={19} strokeWidth={1.8} />
          <span>Sign Out</span>
        </button>

        <p className="mt-3 px-4 text-[10px] tracking-wide text-[#78988A]">
          CleanTech Admin · Version 1.0
        </p>
      </div>
    </aside>
  )
}

export default Sidebar
