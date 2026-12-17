import { type ReactNode, useMemo, useRef, useState } from 'react'
import { type Frame, FrameContext } from '@/components/app/frame-context'
import { isEmbed } from '@/lib/device'
import { cn } from '@/lib/utils'

/** The app's outer box: full screen on phones and in the Showcase iframe, a 430px column on a wide screen. */
export function AppFrame({ toast, children }: { toast?: ReactNode; children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null)
  const [overlay, setOverlay] = useState<HTMLElement | null>(null)
  const frame = useMemo<Frame | null>(
    () =>
      overlay && {
        overlay,
        setContentInert: (inert) => {
          if (content.current) content.current.inert = inert
        },
      },
    [overlay],
  )

  return (
    <FrameContext.Provider value={frame}>
      <div className={cn('app-frame', !isEmbed() && 'app-frame-column')}>
        <div ref={content} className="relative min-h-0 flex-1 overflow-hidden">
          {children}
        </div>
        <div ref={setOverlay} />
        {toast}
      </div>
    </FrameContext.Provider>
  )
}
