import { Search, X } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'

interface SearchFieldProps {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
}

export function SearchField({ label, placeholder, value, onChange }: SearchFieldProps) {
  return (
    <label className="flex h-[46px] flex-none items-center gap-2.5 rounded-xl bg-card px-3.5 focus-within:shadow-[inset_0_0_0_1.5px_var(--cream)]">
      <Search size={18} strokeWidth={1.7} aria-hidden="true" className="flex-none" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        autoComplete="off"
        enterKeyHint="search"
        className="min-w-0 flex-1 appearance-none bg-transparent placeholder:text-tx-3 [&::-webkit-search-cancel-button]:hidden"
        style={{ outline: 'none' }}
      />
      {value && (
        <IconButton aria-label="Clear search" onClick={() => onChange('')} className="-mr-1.5 size-7 bg-transparent">
          <X size={14} strokeWidth={1.7} aria-hidden="true" />
        </IconButton>
      )}
    </label>
  )
}
