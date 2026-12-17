import { cn } from '@/lib/utils'

interface AvatarProps {
  initials: string
  /** Text colour; the tile behind it is a soft tint of the same colour. Leave out for the neutral tile. */
  color?: string
  size?: number
  className?: string
}

/** Decorative: always shown next to the person's or shop's name. */
export function Avatar({ initials, color, size = 42, className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('grid flex-none place-items-center bg-card-2 text-[13px] font-bold', className)}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size / 3),
        ...(color && { color, backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)` }),
      }}
    >
      {initials}
    </span>
  )
}
