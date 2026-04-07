import React from 'react'

const ErrorPage = () => {
  return (
     <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.22),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.18),transparent_35%)]" />

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute bottom-16 right-10 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-6xl grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur">
            Error 404
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-none">
              Lost in the
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                digital void.
              </span>
            </h1>
            <p className="max-w-xl text-lg text-slate-300 leading-8">
              The page you are looking for does not exist, may have been moved, or is temporarily unavailable.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button className="rounded-2xl bg-white text-slate-950 px-6 py-3 font-medium shadow-2xl shadow-white/10 transition hover:scale-[1.02]">
              Back to home
            </button>
            <button className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white backdrop-blur transition hover:bg-white/10">
              Contact support
            </button>
          </div>

          <div className="flex items-center gap-6 pt-6 text-sm text-slate-400">
            <span>Status code: 404</span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span>Request ID: ERR-X29A</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-br from-cyan-500/20 to-violet-500/20 blur-2xl" />
          <div className="relative rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="text-xs text-slate-400">system.log</div>
            </div>

            <div className="mt-6 space-y-4 font-mono text-sm text-slate-300">
              <div className="rounded-2xl bg-slate-900/70 p-4 border border-white/5">
                <p className="text-rose-300">&gt; route_not_found</p>
                <p className="mt-2 text-slate-400">Requested endpoint could not be resolved.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <p className="text-slate-400 text-xs uppercase tracking-[0.2em]">Path</p>
                  <p className="mt-2 text-white">/unknown/page</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <p className="text-slate-400 text-xs uppercase tracking-[0.2em]">Timestamp</p>
                  <p className="mt-2 text-white">12:45:09 UTC</p>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-cyan-400/30 bg-cyan-400/5 p-5">
                <p className="text-cyan-300">Suggested actions</p>
                <ul className="mt-3 space-y-2 text-slate-300 list-disc list-inside">
                  <li>Check the URL for typos</li>
                  <li>Return to the homepage</li>
                  <li>Reach out if the issue persists</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ErrorPage