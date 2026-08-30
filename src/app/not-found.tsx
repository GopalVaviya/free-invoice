import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* ── Header ── */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm transition-transform group-hover:scale-105">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M9 12h6M9 16h6M7 4h10a2 2 0 012 2v14l-4-2-4 2V6a2 2 0 012-2z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="font-bold text-slate-900">Free Invoice Generator</span>
          </Link>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8 text-center">
        <div className="max-w-md">
          <p className="text-sm font-semibold text-indigo-600 tracking-wide uppercase">404 Error</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm text-slate-500 leading-relaxed sm:text-base">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved,
            deleted, or the URL might be incorrect.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors"
            >
              ← Back to Invoice Generator
            </Link>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <p className="text-xs text-slate-400">Looking for our policy pages?</p>
            <div className="mt-2 flex items-center justify-center gap-4 text-xs text-slate-600">
              <Link href="/privacy" className="hover:text-indigo-600 transition-colors">
                Privacy Policy
              </Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-indigo-600 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Free Invoice Generator. All rights reserved.</p>
      </footer>
    </div>
  );
}
