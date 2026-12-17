import { ArrowUp } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { TABS } from '@/components/app/screens'
import { cn } from '@/lib/utils'

function Tab({ to, label, icon: Icon }: (typeof TABS)[number]) {
  return (
    <NavLink
      to={to}
      draggable={false}
      className={({ isActive }) =>
        cn(
          'press flex w-16 flex-col items-center gap-1 pt-1 text-[11px] font-semibold',
          isActive ? 'text-tx' : 'text-tx-4 hover:text-tx-2 active:text-tx-2',
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
          {label}
          <span className={cn('size-1 rounded-full', isActive && 'bg-cream')} />
        </>
      )}
    </NavLink>
  )
}

export function TabBar() {
  return (
    <nav
      aria-label="Main"
      className="safe-bottom flex min-h-[84px] flex-none items-start justify-around border-t border-line bg-bg/92 px-2.5 pt-2.5 backdrop-blur-md"
    >
      {TABS.slice(0, 2).map((tab) => (
        <Tab key={tab.to} {...tab} />
      ))}
      <Link
        to="/app/send"
        aria-label="Send money"
        draggable={false}
        className="press -mt-0.5 grid size-[52px] place-items-center rounded-full bg-cream text-on-cream hover:bg-cream-h active:bg-cream-h"
      >
        <ArrowUp size={22} strokeWidth={1.7} aria-hidden="true" />
      </Link>
      {TABS.slice(2).map((tab) => (
        <Tab key={tab.to} {...tab} />
      ))}
    </nav>
  )
}
