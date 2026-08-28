"use client";

import { useState, useCallback } from "react";

const faqs = [
  {
    question: "Is this invoice generator really free?",
    answer:
      "Yes, 100% free. There are no hidden fees, no premium tiers, and no paywalls. You can create and download as many PDF invoices as you need at no cost.",
  },
  {
    question: "Do I need to create an account or sign up?",
    answer:
      "No. You can start creating invoices immediately — no signup, no login, and no email address required.",
  },
  {
    question: "Is my data safe? Where is it stored?",
    answer:
      "Your data never leaves your device. All invoice data is stored locally in your browser using local storage. We do not transmit or store any of your information on our servers.",
  },
  {
    question: "What formats can I download my invoice in?",
    answer:
      "You can download your invoice as a high-quality PDF file, or use the built-in print function to print it directly from your browser.",
  },
  {
    question: "Can I customize the invoice template?",
    answer:
      "Yes. You can choose from multiple professional templates, customize your business details, add your logo, set tax rates, and configure all line items to match your needs.",
  },
  {
    question: "Does this work on mobile devices?",
    answer:
      "Yes. The invoice generator is fully responsive and works on smartphones, tablets, laptops, and desktops. You can create and download invoices from any device with a modern web browser.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section
      aria-labelledby="faq-heading"
      className="border-t border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h2
          id="faq-heading"
          className="text-center text-2xl font-bold text-slate-900 sm:text-3xl"
        >
          Frequently Asked Questions
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          Everything you need to know about our free invoice generator.
        </p>

        <dl className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-sm"
              >
                <dt>
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="text-sm font-medium text-slate-900 sm:text-base">
                      {faq.question}
                    </span>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className={`ml-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        d="M19 9l-7 7-7-7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </dt>
                <dd
                  id={`faq-answer-${index}`}
                  role="region"
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? "max-h-96 pb-5" : "max-h-0"
                  }`}
                >
                  <p className="px-5 text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
