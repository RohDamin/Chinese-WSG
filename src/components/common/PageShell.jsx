import { Link } from 'react-router-dom'

function PageShell({ title, subtitle, children, fillViewport = false }) {
  return (
    <main
      className={`mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 ${
        fillViewport ? 'flex h-dvh flex-col overflow-hidden' : ''
      }`}
    >
      <header className={`${fillViewport ? 'mb-4 shrink-0' : 'mb-8'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {title}
            </h1>
            {subtitle ? <p className="mt-2 text-base text-slate-500 sm:text-lg">{subtitle}</p> : null}
          </div>
          <Link
            to="/"
            className="rounded-lg border border-slate-300 px-3 py-2 text-base font-medium text-slate-700 transition hover:bg-slate-100"
          >
            목차
          </Link>
        </div>
      </header>

      {fillViewport ? <div className="flex min-h-0 flex-1 flex-col">{children}</div> : children}
    </main>
  )
}

export default PageShell
