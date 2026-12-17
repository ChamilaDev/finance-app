import { ChartPie, CreditCard, House, List, type LucideIcon } from 'lucide-react'

/** Tab screens in bar order. The order also decides which way screens slide. */
export const TABS: { to: string; label: string; icon: LucideIcon }[] = [
  { to: '/app/home', label: 'Home', icon: House },
  { to: '/app/activity', label: 'Activity', icon: List },
  { to: '/app/budgets', label: 'Budgets', icon: ChartPie },
  { to: '/app/card', label: 'Card', icon: CreditCard },
]

const PUSHED = ['/app/send', '/app/split', '/app/goals']

const clean = (path: string) => path.replace(/\/+$/, '')

export const tabIndex = (path: string) => TABS.findIndex((tab) => tab.to === clean(path))
export const isTab = (path: string) => tabIndex(path) >= 0
export const isPushed = (path: string) => PUSHED.includes(clean(path))
