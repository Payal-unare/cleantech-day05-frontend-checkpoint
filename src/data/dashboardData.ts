
import {
  Users,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
} from 'lucide-react'

export const dashboardStats = [
  {
    id: 1,
    title: 'Total Users',
    value: '1,250',
    change: '+12.5%',
    description: 'Compared to last month',
    icon: Users,
    trend: 'up',
  },
  {
    id: 2,
    title: 'Active Projects',
    value: '24',
    change: '+8.2%',
    description: 'Compared to last month',
    icon: BriefcaseBusiness,
    trend: 'up',
  },
  {
    id: 3,
    title: 'Completed Tasks',
    value: '186',
    change: '+15.3%',
    description: 'Compared to last month',
    icon: CheckCircle2,
    trend: 'up',
  },
  {
    id: 4,
    title: 'Pending Tasks',
    value: '32',
    change: '-4.5%',
    description: 'Compared to last month',
    icon: Clock,
    trend: 'down',
  },
] as const
