import { ArrowUpRight } from 'lucide-react'

function App() {
  return (
    <main className="grid min-h-dvh place-items-center bg-slate-950 px-6 py-16 text-slate-50 sm:px-10">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          Shun’s portfolio
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
          I’m building a home for my education, software engineering experience,
          projects, and résumé.
        </p>
        <a
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-500 px-4 py-2 text-sm font-medium hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
          href="https://github.com/sshunf"
        >
          GitHub profile
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </main>
  )
}

export default App
