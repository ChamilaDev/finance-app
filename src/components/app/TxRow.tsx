import { Masked } from '@/components/app/Masked'
import { Avatar } from '@/components/ui/Avatar'
import { CATEGORIES, type Transaction } from '@/data/demo'
import { cn, money } from '@/lib/utils'

interface TxRowProps {
  tx: Transaction
  /** Text after the category, such as "8:12 am" or "Yesterday". */
  when: string
  hidden?: boolean
  onClick: () => void
}

export function TxRow({ tx, when, hidden = false, onClick }: TxRowProps) {
  const category = CATEGORIES[tx.category]
  return (
    <button
      type="button"
      onClick={onClick}
      className="press flex w-full cursor-pointer items-center gap-3 py-2.5 text-left active:opacity-80"
    >
      <Avatar initials={tx.initials} color={category.color} />
      <span className="flex min-w-0 flex-1 flex-col">
        <b className="truncate text-[13.5px]">{tx.name}</b>
        <span className="text-xs text-tx-3">
          {category.name} · {when}
        </span>
      </span>
      <span className={cn('num text-[13.5px] font-medium', tx.amount > 0 && 'text-mint')}>
        <Masked hidden={hidden}>{money(tx.amount, true)}</Masked>
      </span>
    </button>
  )
}
