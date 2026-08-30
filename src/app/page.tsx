import Link from "next/link";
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
              <Link href="/" className="block">
                <span className="text-lg font-bold text-slate-900 sm:text-xl">
                  Free Invoice Generator
                </span>
              </Link>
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
        <div className="mx-auto max-w-[1800px] px-4 pt-8 pb-3 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Free Online Invoice Generator
          </h1>
          <p className="mx-auto mt-3 max-w-3xl text-base text-slate-600 sm:text-lg">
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

      {/* ── Guide: What to Include on a Professional Invoice ── */}
      <section aria-labelledby="invoice-guide-heading" className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2
              id="invoice-guide-heading"
              className="text-2xl font-bold text-slate-900 sm:text-3xl"
            >
              What to Include on a Professional Invoice
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">
              Clear, complete invoices help ensure timely payments from clients and smooth bookkeeping.
              Make sure your invoice includes these essential elements:
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 font-bold">
                1
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Contact & Business Information
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Include your business name, logo, address, email, and phone number, as well as the
                client’s full legal or trading name and billing address.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 font-bold">
                2
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Unique Invoice Number & Dates
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Assign a unique, sequential invoice reference code (e.g. INV-001) along with the date
                of issuance and the explicit payment due date.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 font-bold">
                3
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Itemized Service or Product List
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                List each deliverable clearly with quantity, unit price or hourly rate, and line total
                so clients know exactly what they are paying for.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 font-bold">
                4
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Subtotal, Taxes & Grand Total
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Clearly display the pre-tax subtotal, applicable taxes (VAT, GST, sales tax), any
                applied discounts, and the final grand total due.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 font-bold">
                5
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Payment Terms & Bank Details
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                State your accepted payment methods (direct bank transfer, wire, credit card) along with
                account numbers, routing details, and terms (e.g. Net 15, Net 30).
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 font-bold">
                6
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Thank You & Notes
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                A polite note of appreciation strengthens client relationships. Add any project
                references, purchase order (PO) numbers, or late fee policies here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <FaqSection />

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1800px] px-8 py-12 sm:px-12 lg:px-20">
          <div className="grid gap-10 md:grid-cols-4">
            {/* Brand & description */}
            <div className="md:col-span-2">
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
                <span className="text-base font-bold text-slate-900">Free Invoice Generator</span>
              </div>
              <p className="mt-3 max-w-sm text-sm text-slate-500 leading-relaxed">
                The easiest way to create professional invoices online. 100% free, no signup
                required. Your data stays private — stored only in your browser, never on our servers.
              </p>
            </div>

            {/* Features summary */}
            <div>
              <p className="text-sm font-semibold text-slate-900">Features</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-500">
                <li>✓ Multiple professional templates</li>
                <li>✓ Automatic tax calculation</li>
                <li>✓ High-quality PDF download</li>
                <li>✓ No account or login needed</li>
                <li>✓ Multi-currency support</li>
                <li>✓ Data stays in your browser</li>
              </ul>
            </div>

            {/* Legal & Navigation Links */}
            <div>
              <p className="text-sm font-semibold text-slate-900">Legal & Resources</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-500">
                <li>
                  <Link href="/" className="hover:text-indigo-600 transition-colors">
                    Invoice Maker
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-indigo-600 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-indigo-600 transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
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
