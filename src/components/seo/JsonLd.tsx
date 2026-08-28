const BASE_URL = "https://free-invoice.com";

const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Free Invoice Generator",
  url: BASE_URL,
  description:
    "Create professional invoices online for free. No signup required. Add items, calculate tax, choose a template, and download a PDF instantly.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "All",
  browserRequirements: "Requires a modern web browser",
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

export function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webApplicationSchema),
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
