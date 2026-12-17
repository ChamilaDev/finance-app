import { ChevronRight, QrCode } from 'lucide-react'
import { useState } from 'react'
import { PersonAvatar } from '@/components/app/PersonAvatar'
import { Button } from '@/components/ui/Button'
import { SearchField } from '@/components/ui/SearchField'
import { PEOPLE, type Person } from '@/data/demo'
import { toast } from '@/store/toast'

export function PickStep({ onPick }: { onPick: (person: Person) => void }) {
  const [query, setQuery] = useState('')
  const text = query.trim().toLowerCase()
  const found = PEOPLE.filter(({ full, account }) => `${full} ${account}`.toLowerCase().includes(text))

  return (
    <div className="app-scroll">
      <div className="flex flex-col gap-4 px-5 pt-2.5 pb-[max(24px,env(safe-area-inset-bottom))]">
        <SearchField label="Find someone" placeholder="Name, handle or account" value={query} onChange={setQuery} />

        {!text && (
          <section aria-labelledby="recent-people" className="flex flex-col gap-3">
            <h2 id="recent-people" className="lbl">
              Recent
            </h2>
            <div className="-mx-5 flex gap-3.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {PEOPLE.map((person, i) => (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => onPick(person)}
                  className="press flex w-[58px] flex-none cursor-pointer flex-col items-center gap-1.5 text-xs active:opacity-80"
                >
                  <span className="animate-pop" style={{ animationDelay: `${i * 50}ms` }}>
                    <PersonAvatar person={person} size={54} />
                  </span>
                  {person.first}
                </button>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="everyone" className="flex flex-col">
          <h2 id="everyone" className="lbl mb-2">
            {text ? 'Results' : 'Everyone'}
          </h2>
          {found.map((person) => (
            <button
              key={person.id}
              type="button"
              onClick={() => onPick(person)}
              className="press flex w-full cursor-pointer items-center gap-3 py-2.5 text-left active:opacity-80"
            >
              <PersonAvatar person={person} />
              <span className="flex min-w-0 flex-1 flex-col">
                <b className="truncate text-[13.5px]">{person.full}</b>
                <span className="text-xs text-tx-3">{person.account}</span>
              </span>
              <ChevronRight size={16} strokeWidth={1.7} aria-hidden="true" className="flex-none" />
            </button>
          ))}
          {found.length === 0 && (
            <div role="status" className="flex flex-col items-center gap-1.5 py-8 text-center">
              <b>No one found</b>
              <span className="text-[13.5px] text-tx-3">Check the spelling, or try a handle like @asel.</span>
            </div>
          )}
        </section>

        <Button variant="dark" onClick={() => toast('Demo only. The scanner isn’t connected.')}>
          <QrCode size={18} strokeWidth={1.7} aria-hidden="true" />
          Scan a QR code
        </Button>
      </div>
    </div>
  )
}
