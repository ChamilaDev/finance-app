import { ChevronLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconButton } from '@/components/ui/IconButton'

interface ScreenHeaderProps {
  title: string
  /** Replaces the default (previous screen, or Home when this was the first one opened). */
  onBack?: () => void
  /** Optional button on the right, usually an IconButton. */
  action?: ReactNode
}

export function ScreenHeader({ title, onBack, action }: ScreenHeaderProps) {
  const navigate = useNavigate()
  const goBack = () => {
    // React Router counts entries in history.state.idx; 0 means this screen was opened directly
    const { idx } = (window.history.state ?? {}) as { idx?: number }
    if (idx) void navigate(-1)
    else void navigate('/app/home', { replace: true })
  }

  return (
    <header className="safe-top flex flex-none items-center justify-between gap-3 px-5 pb-1.5">
      <IconButton aria-label="Back" onClick={onBack ?? goBack}>
        <ChevronLeft size={20} strokeWidth={1.7} aria-hidden="true" />
      </IconButton>
      <h1 className="truncate text-lg font-semibold tracking-[-.015em]">{title}</h1>
      {action ?? <span className="size-10 flex-none" />}
    </header>
  )
}
