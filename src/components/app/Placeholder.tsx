import { ScreenHeader } from '@/components/app/ScreenHeader'

/** Temporary screen body. Delete once every page is built. */
export function Placeholder({ title, pushed = false }: { title: string; pushed?: boolean }) {
  return (
    <>
      {pushed && <ScreenHeader title={title} />}
      <main className="app-scroll">
        <div className={pushed ? 'px-5 py-2' : 'safe-top px-5 pb-6'}>
          {!pushed && <h1 className="text-[26px] leading-[1.15] font-semibold tracking-[-.025em]">{title}</h1>}
          <p className="mt-1 text-tx-3">Coming soon</p>
        </div>
      </main>
    </>
  )
}
