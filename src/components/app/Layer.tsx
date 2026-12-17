import { motion, PresenceContext, useIsPresent, usePresenceData, type Variants } from 'motion/react'
import { type ReactNode, useContext } from 'react'
import { LayerActiveContext } from '@/components/app/layer-context'
import { cn } from '@/lib/utils'

/** One full-size screen that animates with the enter / center / exit variants. Goes inside <AnimatePresence>. */
export function Layer({ variants, className, children }: { variants: Variants; className?: string; children: ReactNode }) {
  const present = useIsPresent()
  const active = useContext(LayerActiveContext) && present
  const custom: unknown = usePresenceData()
  return (
    <motion.div
      variants={variants}
      custom={custom}
      initial="enter"
      animate="center"
      exit="exit"
      inert={!present}
      className={cn('absolute inset-0 flex flex-col bg-bg', className)}
    >
      {/* AnimatePresence initial={false} is only about this layer. Without this it would also stop a screen's own
          entrance animations (rings, staggered rows) on first load. */}
      <PresenceContext.Provider value={null}>
        <LayerActiveContext.Provider value={active}>{children}</LayerActiveContext.Provider>
      </PresenceContext.Provider>
    </motion.div>
  )
}
