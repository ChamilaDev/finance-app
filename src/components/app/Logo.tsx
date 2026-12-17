/** The Fathom mark. Decorative: shown next to the name. */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true" className="flex-none">
      <rect width="28" height="28" rx="9" fill="var(--cream)" />
      <path d="M6 10c2.7-2 5.3-2 8 0s5.3 2 8 0" fill="none" stroke="var(--on-cream)" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 13v8" stroke="var(--on-cream)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="14" cy="21" r="2.2" fill="var(--coral)" />
    </svg>
  )
}
