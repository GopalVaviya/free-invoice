const BASE_URL = "https://freeinvoice.fun";

const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${BASE_URL}/#webapp`,
  name: "Free Invoice Generator",
  url: BASE_URL,
  description:
    "Create professional invoices online for free. No signup required. Add items, calculate tax, choose a template, and download a PDF instantly.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "All",
  browserRequirements: "Requires a modern web browser",
  inLanguage: "en-US",
  isPartOf: {
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Create professional PDF invoices",
    "Multiple invoice templates",
    "Automatic tax calculation",
    "No signup or login required",
    "Data stays in your browser",
    "Free to use forever",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${BASE_URL}/#faq`,
  mainEntity: [
    {
      "@type": "Question",
      name: "Is this invoice generator really free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, 100% free. There are no hidden fees, no premium tiers, and no paywalls. You can create and download as many PDF invoices as you need at no cost.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to create an account or sign up?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. You can start creating invoices immediately — no signup, no login, and no email address required.",
      },
    },
    {
      "@type": "Question",
      name: "Is my data safe? Where is it stored?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your data never leaves your device. All invoice data is stored locally in your browser using local storage. We do not transmit or store any of your information on our servers.",
      },
    },
    {
      "@type": "Question",
      name: "What formats can I download my invoice in?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can download your invoice as a high-quality PDF file, or use the built-in print function to print it directly from your browser.",
      },
    },
    {
      "@type": "Question",
      name: "Can I customize the invoice template?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can choose from multiple professional templates, customize your business details, add your logo, set tax rates, and configure all line items to match your needs.",
      },
    },
    {
      "@type": "Question",
      name: "Does this work on mobile devices?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The invoice generator is fully responsive and works on smartphones, tablets, laptops, and desktops. You can create and download invoices from any device with a modern web browser.",
      },
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  name: "Free Invoice Generator",
  url: BASE_URL,
  inLanguage: "en-US",
  description:
    "Create and download professional PDF invoices online for free with no signup required.",
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${BASE_URL}/#howto`,
  name: "How to Create a Free Invoice Online",
  inLanguage: "en-US",
  description:
    "A step-by-step guide to generating and downloading a professional PDF invoice using Free Invoice Generator.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Fill in Your Details",
      text: "Enter your business name, contact info, client details, invoice number, and date.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Add Line Items & Tax",
      text: "Add items or billable services with quantities, rates, and applicable tax rates. Subtotals and totals calculate automatically.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Download Your PDF",
      text: "Choose your preferred template design, preview the invoice, and download the print-ready PDF file instantly.",
    },
  ],
};

export function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webApplicationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
