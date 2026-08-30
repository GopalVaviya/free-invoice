import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Free Invoice Generator. Learn how we handle your data and privacy-first local browser storage.",
  alternates: {
    canonical: "https://freeinvoice.fun/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* ── Navigation ── */}
      <nav aria-label="Main navigation" className="border-b border-slate-200 bg-white">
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
          <Link
            href="/"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            ← Back to Generator
          </Link>
        </div>
      </nav>

      {/* ── Main Content ── */}
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: August 2026</p>

          <div className="mt-8 space-y-8 text-slate-600 leading-relaxed text-sm sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">1. Overview</h2>
              <p>
                At Free Invoice Generator (accessible at{" "}
                <a href="https://freeinvoice.fun" className="text-indigo-600 hover:underline">
                  https://freeinvoice.fun
                </a>
                ), one of our main priorities is the privacy of our visitors. This Privacy Policy
                document outlines the types of information collected and recorded by Free Invoice
                Generator and how we use it.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">
                2. Your Invoice Data Stays on Your Device
              </h2>
              <p>
                Our invoice generator is designed with a privacy-first architecture. Any information you
                enter into the invoice editor—including company names, customer contact info, line
                items, tax rates, logos, and payment instructions—is processed and rendered entirely
                within your web browser.
              </p>
              <p className="mt-2">
                We do not send, transmit, store, or process your invoice content on external servers.
                Saved draft data is stored exclusively in your browser’s LocalStorage on your device and
                can be cleared by you at any time.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">
                3. Third-Party Links & Services
              </h2>
              <p>
                Free Invoice Generator may contain links to external websites or third-party services.
                Our Privacy Policy does not apply to other websites or services, and we encourage you to
                review their respective privacy policies for more information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">4. Consent</h2>
              <p>
                By using our website, you hereby consent to our Privacy Policy and agree to its terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">5. Contact Us</h2>
              <p>
                If you have questions or require more information about our Privacy Policy, please feel
                free to contact us via our website repository or support channels.
              </p>
            </section>
          </div>
        </article>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Free Invoice Generator. All rights reserved.</p>
      </footer>
    </div>
  );
}
