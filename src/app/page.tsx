import { InvoiceGenerator } from "@/components/invoice/InvoiceGenerator";

import { FaqSection } from "@/components/seo/FaqSection";

export default function Home() {
  return (
    <>
      {/* ── Header / Navigation ── */}
      <nav aria-label="Main navigation" className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1800px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M9 12h6M9 16h6M7 4h10a2 2 0 012 2v14l-4-2-4 2V6a2 2 0 012-2z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <a href="/" className="block">
                <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
                  Free Invoice Generator
                </h1>
              </a>
              <p className="hidden text-sm text-slate-500 sm:block">
                Create professional invoices — free, no signup
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            100% Free · No Login
          </div>
        </div>
      </nav>



      {/* ── Hero Intro ── */}
      <section aria-label="Introduction" className="bg-slate-50">
        <div className="mx-auto max-w-[1800px] px-4 pt-6 pb-2 sm:px-6 lg:px-8">
          <p className="mx-auto max-w-3xl text-center text-base text-slate-600 sm:text-lg">
            Generate professional PDF invoices in seconds — completely free, no account required.
            Choose a template, fill in your details, add line items with automatic tax calculations,
            and download a polished invoice ready to send to your clients.
          </p>
        </div>
      </section>

      {/* ── Invoice Generator (main app) ── */}
      <main className="flex-1 bg-slate-50">
        <article>
          <InvoiceGenerator />
        </article>
      </main>

      {/* ── How It Works ── */}
      <section aria-labelledby="how-it-works-heading" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <h2
            id="how-it-works-heading"
            className="text-center text-2xl font-bold text-slate-900 sm:text-3xl"
          >
            How to Create a Free Invoice
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            Our free invoice generator makes billing easy. Follow these three simple steps to
            create and download a professional invoice in under a minute.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {/* Step 1 */}
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                1. Fill in Your Details
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Enter your business name, client information, invoice number, and date. All fields
                auto-save to your browser so you never lose progress.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                2. Add Line Items & Tax
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Add as many items or services as you need. Set quantities, rates, and tax
                percentages — totals are calculated automatically in real time.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                3. Download Your PDF
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Preview your invoice live, choose from professional templates, then download a
                high-quality PDF or print it directly — all completely free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <FaqSection />



      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1800px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Brand & description */}
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M9 12h6M9 16h6M7 4h10a2 2 0 012 2v14l-4-2-4 2V6a2 2 0 012-2z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-sm font-bold text-slate-900">Free Invoice Generator</span>
              </div>
              <p className="mt-3 text-sm text-slate-500">
                The easiest way to create professional invoices online. 100% free, no signup
                required. Your data stays private — stored only in your browser, never on our servers.
              </p>
            </div>

            {/* Features summary */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Features</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-500">
                <li>✓ Multiple professional templates</li>
                <li>✓ Automatic tax calculation</li>
                <li>✓ High-quality PDF download</li>
                <li>✓ No account or login needed</li>
                <li>✓ Works on all devices</li>
                <li>✓ Data stays in your browser</li>
              </ul>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Legal</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-500">
                <li>
                  <a href="/privacy" className="hover:text-indigo-600 transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-indigo-600 transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} Free Invoice Generator. Free online invoice maker — create, customize,
              and download professional PDF invoices with no signup.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

