import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Free Invoice Generator. Understand the guidelines and conditions for using our free invoice maker tool.",
  alternates: {
    canonical: "https://freeinvoice.fun/terms",
  },
};

export default function TermsPage() {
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
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: August 2026</p>

          <div className="mt-8 space-y-8 text-slate-600 leading-relaxed text-sm sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing and using Free Invoice Generator (
                <a href="https://freeinvoice.fun" className="text-indigo-600 hover:underline">
                  https://freeinvoice.fun
                </a>
                ), you agree to comply with and be bound by these Terms of Service. If you do not
                agree to these terms, please do not use our website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">2. Description of Service</h2>
              <p>
                Free Invoice Generator provides an online utility that enables individuals and
                businesses to compose, style, calculate, and download professional PDF invoices
                without requiring user registration or payment.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">
                3. User Responsibilities & Content
              </h2>
              <p>
                You are solely responsible for ensuring the accuracy, legality, and validity of all
                data, line items, pricing, tax rates, and client details entered into your invoices.
                Free Invoice Generator does not provide legal, financial, or tax accounting advice.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">4. Intellectual Property</h2>
              <p>
                All interface designs, code, software, branding, and layouts of Free Invoice Generator
                remain the property of the website creators. However, you retain complete ownership of
                all content, information, and invoice documents that you produce using the tool.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">
                5. Disclaimer of Warranties
              </h2>
              <p>
                This service is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of
                any kind, express or implied. While we strive to ensure high reliability, uninterrupted
                browser operation, and accurate PDF calculations, we do not guarantee that the service
                will be completely error-free.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">6. Limitation of Liability</h2>
              <p>
                In no event shall Free Invoice Generator or its contributors be liable for any direct,
                indirect, incidental, consequential, or punitive damages arising from the use of, or
                inability to use, this service or any invoices generated through it.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">7. Modifications to Terms</h2>
              <p>
                We reserve the right to revise these Terms of Service at any time. Continued use of the
                website following any changes signifies your acceptance of the revised terms.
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
