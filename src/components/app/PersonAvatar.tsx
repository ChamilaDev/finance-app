import type { Person } from '@/data/demo'
import { cn } from '@/lib/utils'

interface PersonAvatarProps {
  person: Pick<Person, 'initials' | 'color'>
  size?: number
  className?: string
}

/** A person: round and solid, where shops and categories are soft square tiles. Decorative, next to the name. */
export function PersonAvatar({ person, size = 42, className }: PersonAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('grid flex-none place-items-center rounded-full font-bold text-bg', className)}
      style={{ width: size, height: size, background: person.color, fontSize: Math.max(12, Math.round(size * 0.3)) }}
    >
      {person.initials}
    </span>
  )
}
