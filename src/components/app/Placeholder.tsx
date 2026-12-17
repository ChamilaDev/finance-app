/** Temporary screen body. Delete once every page is built. */
export function Placeholder({ title }: { title: string }) {
  return (
    <main className="app-frame safe-top safe-bottom items-center justify-center px-5 text-center">
      <h1 className="text-[26px] font-semibold tracking-[-.025em]">{title}</h1>
      <p className="mt-1 text-tx-3">Coming soon</p>
    </main>
  )
}
