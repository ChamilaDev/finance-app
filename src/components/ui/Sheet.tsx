import { AnimatePresence, motion, useDragControls, useIsPresent } from 'motion/react'
import { type ReactNode, type RefObject, useContext, useEffect, useEffectEvent, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FrameContext, type Frame } from '@/components/app/frame-context'
import { LayerActiveContext } from '@/components/app/layer-context'
import { backdrop, sheet, SHEET_CLOSE_DRAG } from '@/lib/motion'

interface SheetProps {
  open: boolean
  onClose: () => void
  /** Names the dialog for screen readers. */
  label: string
  children: ReactNode
}

/** Bottom sheet. Closes with a backdrop tap, a downward drag or Escape. */
export function Sheet({ open, ...props }: SheetProps) {
  const frame = useContext(FrameContext)
  const screenActive = useContext(LayerActiveContext)
  if (!frame) return null
  return createPortal(
    <AnimatePresence>{open && screenActive && <SheetPanel frame={frame} {...props} />}</AnimatePresence>,
    frame.overlay,
  )
}

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex="0"]'

function SheetPanel({ frame, onClose, label, children }: Omit<SheetProps, 'open'> & { frame: Frame }) {
  const panel = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const controls = useDragControls()
  const scrolls = useOverflows(body)
  const present = useIsPresent()

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'Tab') {
      keepFocusInside(event, panel.current)
    }
  })

  // While open, the screen behind can't be tapped, focused or scrolled. Focus goes back where it was on close.
  useEffect(() => {
    if (!present) return
    const before = document.activeElement
    const listener = (event: KeyboardEvent) => onKeyDown(event)
    frame.setContentInert(true)
    panel.current?.focus({ preventScroll: true })
    document.addEventListener('keydown', listener)
    return () => {
      document.removeEventListener('keydown', listener)
      frame.setContentInert(false)
      if (before instanceof HTMLElement) before.focus({ preventScroll: true })
    }
  }, [present, frame])

  return (
    <>
      <motion.div
        variants={backdrop}
        initial="hidden"
        animate="show"
        exit="exit"
        onClick={onClose}
        className="absolute inset-0 z-40 touch-none bg-black/55"
      />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        variants={sheet}
        initial="hidden"
        animate="show"
        exit="exit"
        drag="y"
        dragControls={controls}
        // When the content is tall enough to scroll, only the handle drags the sheet
        dragListener={!scrolls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 1 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > SHEET_CLOSE_DRAG) onClose()
        }}
        className="absolute inset-x-0 bottom-0 z-[41] flex max-h-[88%] flex-col rounded-t-3xl bg-bg-2 shadow-pop"
        style={{ outline: 'none' }}
      >
        <div
          className="flex-none touch-none pt-2.5 pb-3.5"
          onPointerDown={(event) => {
            if (scrolls) controls.start(event)
          }}
        >
          <div className="mx-auto h-[5px] w-10 rounded-full bg-line-2" />
        </div>
        <div
          ref={body}
          className={`min-h-0 px-5 pb-[max(28px,env(safe-area-inset-bottom))] ${scrolls ? 'app-scroll' : 'overflow-hidden'}`}
        >
          {children}
        </div>
      </motion.div>
    </>
  )
}

/** Tab and Shift+Tab wrap around inside the sheet. */
function keepFocusInside(event: KeyboardEvent, panel: HTMLElement | null) {
  const items = panel?.querySelectorAll<HTMLElement>(FOCUSABLE)
  const first = items?.[0]
  const last = items?.[items.length - 1]
  const active = document.activeElement
  if (!panel || !first || !last) {
    event.preventDefault()
  } else if (event.shiftKey ? active === first || active === panel : active === last) {
    event.preventDefault()
    ;(event.shiftKey ? last : first).focus()
  } else if (!panel.contains(active)) {
    event.preventDefault()
    first.focus()
  }
}

function useOverflows(ref: RefObject<HTMLElement | null>) {
  const [overflows, setOverflows] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new ResizeObserver(() => setOverflows(element.scrollHeight > element.clientHeight + 1))
    observer.observe(element)
    for (const child of element.children) observer.observe(child)
    return () => observer.disconnect()
  }, [ref])
  return overflows
}
