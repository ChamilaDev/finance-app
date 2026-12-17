import { Check } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { TOAST_MS, toast as toastVariants } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { clearToast, useToast } from '@/store/toast'

/** Rendered once by AppFrame. Show a message with toast('…') from store/toast. */
export function Toast({ aboveTabs }: { aboveTabs: boolean }) {
  const current = useToast((s) => s.current)

  useEffect(() => {
    if (!current) return
    const timer = setTimeout(() => clearToast(current.id), TOAST_MS)
    return () => clearTimeout(timer)
  }, [current])

  return (
    // Always in the page, so screen readers announce the text when it changes
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'pointer-events-none absolute inset-x-4 z-50',
        aboveTabs
          ? 'bottom-[calc(max(84px,64px+env(safe-area-inset-bottom))+16px)]'
          : 'bottom-[max(24px,env(safe-area-inset-bottom))]',
      )}
    >
      <AnimatePresence mode="wait">
        {current && (
          <motion.div
            key={current.id}
            variants={toastVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="flex items-center gap-2.5 rounded-xl bg-cream px-4 py-[13px] text-sm font-semibold text-on-cream"
          >
            <Check size={18} strokeWidth={1.7} aria-hidden="true" className="flex-none" />
            {current.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
