import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { TemplateBuilder } from "@/components/invoice/TemplateBuilder";

const BASE_URL = "https://freeinvoice.fun";
const PAGE_URL = `${BASE_URL}/invoice-template-builder`;

export const metadata: Metadata = {
  title: "Free Invoice Template Builder — Customize Invoice Layouts Online",
  description:
    "Design custom invoice templates for free. Upload backgrounds, enter custom width & height dimensions, align text to the left, center, or right, and download PDFs instantly.",
  keywords: [
    "invoice template builder",
    "custom invoice template",
    "design invoice layout",
    "free invoice template maker",
    "customizable invoice generator",
    "upload invoice background",
    "custom invoice dimensions",
    "invoice template maker online",
    "free billing layout designer",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Free Invoice Generator",
    title: "Free Invoice Template Builder — Customize Layouts Online",
    description:
      "Build tailored invoice templates with custom backgrounds, custom width & height, text placement on the left/center/right, and instant PDF download.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Invoice Template Builder — Customize Layouts Online",
    description:
      "Design personalized invoice templates with custom backgrounds, dimensions, and text alignment. 100% free, no signup required.",
  },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}/#app`,
      name: "Custom Invoice Template Builder",
      url: PAGE_URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "All",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "Free tool to build custom invoice templates. Upload background watermarks, change dimensions (W×H), place text blocks with 3-side alignment, and download printable PDFs.",
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How does the custom invoice template builder work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Upload your company background image, enter custom width and height dimensions in millimeters, and add text boxes placed on the left, center, or right side of the invoice.",
          },
        },
        {
          "@type": "Question",
          name: "Can I upload my own company background or watermark?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can upload any PNG, JPG, or SVG image to serve as a background or watermark for your invoice. The preview and final PDF output will render your image with clean legibility.",
          },
        },
        {
          "@type": "Question",
          name: "Can I change the dimensions of my invoice to custom sizes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can enter any width and height in millimeters (e.g. A4 210×297 mm, US Letter 216×279 mm, or custom sizes). The PDF generator will format the document to match your exact specified dimensions.",
          },
        },
        {
          "@type": "Question",
          name: "How does text placement work in the invoice builder?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can add multiple text blocks and assign each one to the Left, Center, or Right side of the invoice. You can also customize font sizes, weights, and text colors.",
          },
        },
        {
          "@type": "Question",
          name: "How long is my custom template saved?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Your custom template design is securely saved in your browser storage with a 24-hour expiration so your progress is preserved.",
          },
        },
      ],
    },
  ],
};

export default function InvoiceTemplateBuilderPage() {
  return (
    <>
      <Script
        id="template-builder-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      {/* Navigation */}
      <nav aria-label="Main navigation" className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1800px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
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
            <span className="text-lg font-bold text-slate-900">
              Free Invoice Generator
            </span>
          </Link>

          <Link
            href="/"
            className="text-xs sm:text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Standard Invoice Maker
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 pt-8 pb-6 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 mb-3 border border-indigo-200/60">
            <span>✨</span> Custom Template Studio &amp; Invoice Generator
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Custom Invoice Template Builder
          </h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg max-w-2xl mx-auto">
            Design your custom invoice layout with precision. Upload background graphics, specify custom width &amp; height dimensions, place text blocks on the left, center, or right, add item tables, and generate your PDF invoice immediately.
          </p>
        </div>
      </header>

      {/* Main Interactive Studio App */}
      <main className="flex-1 bg-slate-50 py-6">
        <TemplateBuilder />
      </main>

      {/* Features & Guide Section */}
      <section aria-labelledby="custom-features-heading" className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 id="custom-features-heading" className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Powerful Customization Options for Your Invoices
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Tailor every aspect of your invoice to reflect your branding, paper sizes, and legal requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 font-bold mb-3">
                🖼️
              </div>
              <h3 className="text-base font-semibold text-slate-900">Upload Backgrounds</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Add your company letterhead, background pattern, or watermark. Renders smoothly on screen and in high-resolution PDF exports.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 font-bold mb-3">
                📐
              </div>
              <h3 className="text-base font-semibold text-slate-900">Custom Dimensions</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Need US Letter, standard A4, compact receipt format, or custom sizes? Simply type the width and height in millimeters.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 font-bold mb-3">
                ↔️
              </div>
              <h3 className="text-base font-semibold text-slate-900">3-Side Text Alignment</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Position your business name, titles, and payment instructions on the <strong>Left</strong>, <strong>Center</strong>, or <strong>Right</strong> with custom fonts and colors.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 font-bold mb-3">
                💾
              </div>
              <h3 className="text-base font-semibold text-slate-900">Auto-Save Protection</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Template configurations auto-save to local browser storage for 24 hours so your customizations are safe while you work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Build a Custom Invoice Template */}
      <section aria-labelledby="how-to-guide-heading" className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 id="how-to-guide-heading" className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
            How to Build and Download Your Custom Invoice
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-6 border border-slate-200 shadow-xs text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-sm mx-auto mb-4">
                1
              </span>
              <h3 className="text-sm font-bold text-slate-900">Design Your Layout</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Configure custom dimensions, upload a background image or letterhead, and set up your brand colors.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 border border-slate-200 shadow-xs text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-sm mx-auto mb-4">
                2
              </span>
              <h3 className="text-sm font-bold text-slate-900">Add Text &amp; Item Tables</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Add text blocks and choose whether they appear on the left, center, or right. Configure product/service tables and calculate taxes automatically.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 border border-slate-200 shadow-xs text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-sm mx-auto mb-4">
                3
              </span>
              <h3 className="text-sm font-bold text-slate-900">Generate &amp; Download PDF</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Review your real-time live preview, then click Download PDF or Print. Your invoice is generated right on this page with no sign-up needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section aria-labelledby="template-faq-heading" className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 id="template-faq-heading" className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Template Builder FAQs
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Everything you need to know about customizing and downloading invoice templates.
            </p>
          </div>

          <div className="space-y-4">
            <details className="group rounded-xl border border-slate-200 bg-slate-50/50 p-5 open:bg-white transition-all shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-900">
                <span>Can I upload my own background image or watermark?</span>
                <span className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Yes! Under the &quot;Background &amp; Theme Colors&quot; section, click &quot;Choose Background Image&quot; to upload any JPEG or PNG file. It will immediately appear in your live preview and will be printed directly into the high-resolution PDF document.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-slate-50/50 p-5 open:bg-white transition-all shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-900">
                <span>Can I enter custom dimensions for non-standard paper?</span>
                <summary className="hidden" />
                <span className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Yes. You can specify any width and height in millimeters. Standard options like A4 (210×297 mm) and US Letter (216×279 mm) are available as one-click presets, or you can enter any custom measurements for receipt slips or oversized documents.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-slate-50/50 p-5 open:bg-white transition-all shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-900">
                <span>How does the 3-side text alignment work?</span>
                <span className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                For each text box you add, you can click Left, Center, or Right. If you select Left and enter your company name, it will align flush to the left. If you select Right for invoice title and invoice number, they align to the right side.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-slate-50/50 p-5 open:bg-white transition-all shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-900">
                <span>How long is my template stored in the browser?</span>
                <span className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Custom templates are stored locally in your browser with a 24-hour expiration mechanism. Your changes and custom layouts remain intact during your session and for up to 24 hours.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1800px] px-8 py-12 sm:px-12 lg:px-20">
          <div className="grid gap-10 md:grid-cols-4">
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
                Create and customize professional invoices online with 0 sign-ups. Your custom layout and invoice information remain private on your device.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">Template Features</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-500">
                <li>✓ Custom Dimensions (W×H mm)</li>
                <li>✓ Background &amp; Watermark Upload</li>
                <li>✓ 3-Side Alignment (Left/Center/Right)</li>
                <li>✓ 24-hour Auto-Save Protection</li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">Links &amp; Tools</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-500">
                <li>
                  <Link href="/" className="hover:text-indigo-600 transition-colors">
                    Standard Invoice Maker
                  </Link>
                </li>
                <li>
                  <Link href="/invoice-template-builder" className="hover:text-indigo-600 transition-colors font-medium text-indigo-600">
                    Template Studio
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
              © {new Date().getFullYear()} Free Invoice Generator. Free custom invoice template builder and PDF generator.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
