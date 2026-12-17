import { Delete } from 'lucide-react'
import { useEffect, useEffectEvent } from 'react'
import { tap } from '@/lib/haptics'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'delete'] as const
export type KeypadKey = (typeof KEYS)[number]

interface KeypadProps {
  onKey: (key: KeypadKey) => void
  /** Also listen to a physical keyboard. Turn off while something covers the keypad. */
  keyboard?: boolean
}

export function Keypad({ onKey, keyboard = true }: KeypadProps) {
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const typing = event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement
    if (typing || event.ctrlKey || event.metaKey || event.altKey) return
    const key = event.key === 'Backspace' ? 'delete' : KEYS.find((k) => k === event.key)
    if (!key) return
    event.preventDefault()
    onKey(key)
  })

  useEffect(() => {
    if (!keyboard) return
    const listener = (event: KeyboardEvent) => onKeyDown(event)
    document.addEventListener('keydown', listener)
    return () => document.removeEventListener('keydown', listener)
  }, [keyboard])

  return (
    <div role="group" aria-label="Amount keypad" className="grid grid-cols-3 gap-1.5">
      {KEYS.map((key) => (
        <button
          key={key}
          type="button"
          aria-label={key === 'delete' ? 'Delete' : key === '.' ? 'Decimal point' : undefined}
          onClick={() => {
            tap()
            onKey(key)
          }}
          className="num press grid h-[54px] cursor-pointer place-items-center rounded-xl text-2xl hover:bg-card active:bg-card-2 [@media(max-height:700px)]:h-12"
        >
          {key === 'delete' ? <Delete size={24} strokeWidth={1.7} aria-hidden="true" /> : key}
        </button>
      ))}
    </div>
  )
}
