import type { CustomTemplateConfig, FieldVisibility, Invoice, InvoiceItem, TableLabels, TemplateElement } from "./types";

const STORAGE_KEY = "invoice-generator-data";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function dueDateISO(): string {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date.toISOString().slice(0, 10);
}

function generateInvoiceNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const random = String(Math.floor(Math.random() * 900) + 100);
  return `INV-${year}${month}-${random}`;
}

export function createDefaultTableLabels(): TableLabels {
  return {
    item: "Item",
    quantity: "Qty",
    unitPrice: "Price",
    discount: "Discount",
    tax: "Tax",
    total: "Total",
  };
}

export function createDefaultFieldVisibility(): FieldVisibility {
  return {
    invoiceTitle: true,
    businessName: true,
    customerName: true,
    businessEmail: true,
    businessPhone: true,
    businessAddress: false,
    businessCity: false,
    businessState: false,
    businessZip: false,
    businessCountry: false,
    businessWebsite: false,
    businessLogo: false,
    customerEmail: true,
    customerPhone: true,
    customerAddress: false,
    customerCity: false,
    customerState: false,
    customerZip: false,
    customerCountry: false,
    dueDate: false,
    paymentTerms: false,
    itemTax: true,
    itemDiscount: true,
    invoiceTax: false,
    invoiceDiscount: false,
    notes: false,
    signature: false,
  };
}

export function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function createEmptyItem(): InvoiceItem {
  return {
    id: generateId(),
    name: "",
    quantity: 1,
    unitPrice: 0,
    tax: 0,
    discount: 0,
  };
}

export function createDefaultInvoice(): Invoice {
  return {
    business: {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      country: "",
      website: "",
      logo: null,
    },
    customer: {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    },
    invoiceInfo: {
      invoiceTitle: "INVOICE",
      invoiceNumber: generateInvoiceNumber(),
      invoiceDate: todayISO(),
      dueDate: dueDateISO(),
      currency: "USD",
    },
    items: [createEmptyItem()],
    totals: {
      taxRate: 0,
      invoiceDiscount: 0,
    },
    additional: {
      paymentTerms: "",
      notes: "",
      signature: null,
    },
    template: "professional",
    fieldVisibility: createDefaultFieldVisibility(),
    tableLabels: createDefaultTableLabels(),
  };
}

export function saveInvoice(invoice: Invoice): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(invoice));
  } catch {
    // Storage full or unavailable — silently ignore
  }
}

export function loadInvoice(): Invoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Invoice;
    if (!parsed.items?.length) {
      parsed.items = [createEmptyItem()];
    }
    // If local storage contains old sample/demo invoice data, reset to clean default invoice (subtotal 0)
    const hasSampleDemoItems = parsed.items?.some(
      (item) =>
        item.name?.includes("Financial Risk Assessment") ||
        item.name?.includes("Corporate Compliance") ||
        parsed.business?.name?.includes("Sterling")
    );
    if (hasSampleDemoItems) {
      return createDefaultInvoice();
    }
    // Migrate: add fieldVisibility if missing or incomplete (existing stored data)
    parsed.fieldVisibility = {
      ...createDefaultFieldVisibility(),
      ...(parsed.fieldVisibility || {}),
    };
    parsed.tableLabels = {
      ...createDefaultTableLabels(),
      ...(parsed.tableLabels || {}),
    };
    if (!parsed.additional) {
      parsed.additional = { paymentTerms: "", notes: "", signature: null };
    }
    if (parsed.invoiceInfo && !parsed.invoiceInfo.invoiceTitle) {
      parsed.invoiceInfo.invoiceTitle = "INVOICE";
    }
    const rawInvoice = parsed as unknown as Record<string, Record<string, unknown>>;
    if (rawInvoice?.invoiceInfo?.paymentTerms && !parsed.additional.paymentTerms) {
      parsed.additional.paymentTerms = rawInvoice.invoiceInfo.paymentTerms as string;
    }
    if (
      (parsed.template as string) === "modern" ||
      (parsed.template as string) === "creative" ||
      (parsed.template as string) === "corporate" ||
      (parsed.template as string) === "custom" ||
      (parsed.template as string) === "classic"
    ) {
      parsed.template = "professional";
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearStoredInvoice(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

/**
 * Reads an image file and compresses/downscales it client-side.
 * This keeps base64 strings under 400KB so they fit comfortably within localStorage's 5MB quota.
 */
export async function readAndCompressImage(
  file: File,
  maxDimension = 1600,
  quality = 0.85
): Promise<string> {
  // If SVG, read as data URL directly
  if (file.type === "image/svg+xml") {
    return readFileAsDataUrl(file);
  }

  // If small PNG (< 350KB), read directly to maintain crisp transparency
  if (file.type === "image/png" && file.size < 350 * 1024) {
    return readFileAsDataUrl(file);
  }

  return new Promise((resolve, reject) => {
    const rawUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(rawUrl);
      try {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          readFileAsDataUrl(file).then(resolve).catch(reject);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const outputType = file.type === "image/png" && file.size < 600 * 1024 ? "image/png" : "image/jpeg";
        const dataUrl = canvas.toDataURL(outputType, quality);
        resolve(dataUrl);
      } catch {
        readFileAsDataUrl(file).then(resolve).catch(reject);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(rawUrl);
      readFileAsDataUrl(file).then(resolve).catch(reject);
    };
    img.src = rawUrl;
  });
}

const CUSTOM_TEMPLATE_STORAGE_KEY = "custom-invoice-template-data";
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function createDefaultCustomTemplate(): CustomTemplateConfig {
  return {
    id: generateId(),
    name: "My Custom Template",
    width: 210, // mm (A4)
    height: 297, // mm (A4)
    backgroundImage: null,
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    accentColor: "#4f46e5",
    pdfFilename: "",
    elements: [
      {
        id: generateId(),
        type: "subtotal",
        alignment: "right",
      },
    ],
    textBlocks: [],
    tableBlocks: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function createFreelancerPreset(): CustomTemplateConfig {
  return {
    id: generateId(),
    name: "Freelance & Consulting Invoice",
    width: 210,
    height: 297,
    backgroundImage: null,
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    accentColor: "#4f46e5",
    pdfFilename: "consulting-invoice",
    elements: [
      {
        id: generateId(),
        type: "textbox",
        alignment: "left",
        label: "Invoice Title",
        content: "CONSULTING & DESIGN INVOICE",
        fontSize: 22,
        fontWeight: "bold",
        color: "#1e1b4b",
      },
      {
        id: generateId(),
        type: "textbox",
        alignment: "left",
        label: "Provider Info",
        content: "Apex Creative Studio\n123 Innovation Way, Suite 400\ncontact@apexcreative.studio | (555) 234-5678",
        fontSize: 13,
        fontWeight: "normal",
        color: "#475569",
      },
      {
        id: generateId(),
        type: "textbox",
        alignment: "left",
        label: "Client Info",
        content: "Billed To: {customerName}\nInvoice No: #{invoiceNumber}\nIssue Date: {invoiceDate} | Due Date: {dueDate}",
        fontSize: 14,
        fontWeight: "medium",
        color: "#0f172a",
      },
      {
        id: generateId(),
        type: "table",
        alignment: "center",
        tableTitle: "Professional Services Rendered",
        tableLabels: {
          item: "Service & Deliverable",
          quantity: "Hours",
          unitPrice: "Rate / Hr",
          discount: "Discount",
          tax: "Tax",
          total: "Total Amount",
        },
        items: [
          {
            id: generateId(),
            name: "Full-Stack Web Application Architecture & Setup",
            quantity: 20,
            unitPrice: 95,
            discount: 0,
            tax: 0,
          },
          {
            id: generateId(),
            name: "Custom UI Design & Interactive Component Library",
            quantity: 15,
            unitPrice: 85,
            discount: 0,
            tax: 0,
          },
        ],
        fieldVisibility: {
          itemTax: false,
          itemDiscount: false,
        },
      },
      {
        id: generateId(),
        type: "subtotal",
        alignment: "right",
      },
      {
        id: generateId(),
        type: "textbox",
        alignment: "left",
        label: "Payment Terms",
        content: "Payment Terms: Due within 14 days via Direct Wire or Stripe.\nThank you for choosing Apex Creative Studio!",
        fontSize: 12,
        fontWeight: "normal",
        color: "#64748b",
      },
    ],
    textBlocks: [],
    tableBlocks: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function createContractorPreset(): CustomTemplateConfig {
  return {
    id: generateId(),
    name: "Contractor (Labor & Materials)",
    width: 210,
    height: 297,
    backgroundImage: null,
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    accentColor: "#0284c7",
    pdfFilename: "contractor-work-order",
    elements: [
      {
        id: generateId(),
        type: "textbox",
        alignment: "left",
        label: "Invoice Header",
        content: "BUILDERS & CONTRACTORS WORK ORDER",
        fontSize: 22,
        fontWeight: "bold",
        color: "#0369a1",
      },
      {
        id: generateId(),
        type: "textbox",
        alignment: "left",
        label: "Project Details",
        content: "Contractor: Summit Construction Group | Lic #SCG-49821\nClient: {customerName} | Project Ref: #{invoiceNumber}",
        fontSize: 13,
        fontWeight: "medium",
        color: "#334155",
      },
      {
        id: generateId(),
        type: "table",
        alignment: "center",
        tableTitle: "Section 1: Materials & Supplies",
        tableLabels: {
          item: "Material Item",
          quantity: "Units",
          unitPrice: "Unit Cost",
          discount: "Discount",
          tax: "Tax",
          total: "Line Total",
        },
        items: [
          {
            id: generateId(),
            name: "Grade-A Timber Framing & Joists (16ft)",
            quantity: 40,
            unitPrice: 28.5,
            discount: 0,
            tax: 0,
          },
          {
            id: generateId(),
            name: "High-Strength Portland Concrete Mix (50lb)",
            quantity: 25,
            unitPrice: 12.0,
            discount: 0,
            tax: 0,
          },
        ],
        fieldVisibility: {
          itemTax: false,
          itemDiscount: false,
        },
      },
      {
        id: generateId(),
        type: "table",
        alignment: "center",
        tableTitle: "Section 2: On-Site Labor & Equipment",
        tableLabels: {
          item: "Trade / Craft",
          quantity: "Days",
          unitPrice: "Day Rate",
          discount: "Discount",
          tax: "Tax",
          total: "Total Labor",
        },
        items: [
          {
            id: generateId(),
            name: "Senior Carpenter & Framing Crew",
            quantity: 3,
            unitPrice: 450,
            discount: 0,
            tax: 0,
          },
          {
            id: generateId(),
            name: "Machinery Operation & Site Excavation",
            quantity: 1,
            unitPrice: 650,
            discount: 0,
            tax: 0,
          },
        ],
        fieldVisibility: {
          itemTax: false,
          itemDiscount: false,
        },
      },
      {
        id: generateId(),
        type: "subtotal",
        alignment: "right",
      },
      {
        id: generateId(),
        type: "textbox",
        alignment: "center",
        label: "Footer Note",
        content: "All work completed in compliance with local structural codes. Payment due on receipt.",
        fontSize: 12,
        fontWeight: "medium",
        color: "#64748b",
      },
    ],
    textBlocks: [],
    tableBlocks: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function createCorporatePreset(): CustomTemplateConfig {
  return {
    id: generateId(),
    name: "Corporate Executive Invoice",
    width: 210,
    height: 297,
    backgroundImage: null,
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    accentColor: "#0f766e",
    pdfFilename: "corporate-invoice",
    elements: [
      {
        id: generateId(),
        type: "textbox",
        alignment: "left",
        label: "Corporate Title",
        content: "COMMERCIAL CORPORATE INVOICE",
        fontSize: 22,
        fontWeight: "bold",
        color: "#134e4a",
      },
      {
        id: generateId(),
        type: "textbox",
        alignment: "left",
        label: "Company Tax & Reg",
        content: "{businessName}\nCorporate Tax ID: US-EIN-94827104\nDepartment of Enterprise Accounts",
        fontSize: 13,
        fontWeight: "medium",
        color: "#475569",
      },
      {
        id: generateId(),
        type: "textbox",
        alignment: "right",
        label: "Account Details",
        content: "Account #: ACCT-8921 | Invoice #: {invoiceNumber}\nDate: {invoiceDate} | Due: {dueDate}",
        fontSize: 13,
        fontWeight: "medium",
        color: "#0f172a",
      },
      {
        id: generateId(),
        type: "table",
        alignment: "center",
        tableTitle: "Procured Goods & Commercial Items",
        items: [
          {
            id: generateId(),
            name: "Enterprise Cloud Subscription (Annual License)",
            quantity: 1,
            unitPrice: 1200,
            discount: 0,
            tax: 0,
          },
          {
            id: generateId(),
            name: "Dedicated Technical Support & SLA (Tier 1)",
            quantity: 12,
            unitPrice: 150,
            discount: 0,
            tax: 0,
          },
        ],
        fieldVisibility: {
          itemTax: false,
          itemDiscount: false,
        },
      },
      {
        id: generateId(),
        type: "subtotal",
        alignment: "right",
      },
      {
        id: generateId(),
        type: "textbox",
        alignment: "right",
        label: "Signoff",
        content: "Authorized Corporate Officer: __________________________",
        fontSize: 13,
        fontWeight: "medium",
        color: "#334155",
      },
    ],
    textBlocks: [],
    tableBlocks: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function saveCustomTemplate(config: CustomTemplateConfig): void {
  if (typeof window === "undefined") return;
  try {
    const payload = {
      config,
      savedAt: Date.now(),
      expiresAt: Date.now() + ONE_DAY_MS,
    };
    localStorage.setItem(CUSTOM_TEMPLATE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Storage full or unavailable
  }
}

export function loadCustomTemplate(): CustomTemplateConfig | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CUSTOM_TEMPLATE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);

    // 1-day expiry check
    if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
      localStorage.removeItem(CUSTOM_TEMPLATE_STORAGE_KEY);
      return null;
    }

    const config: CustomTemplateConfig = parsed.config || parsed;
    if (!config.textBlocks) config.textBlocks = [];
    if (!config.tableBlocks) config.tableBlocks = [];
    if (!config.elements || !Array.isArray(config.elements)) {
      config.elements = [];
    }

    // If local storage contains old default elements ("INVOICE" / "Your Company Name"), clear them
    const hasOldDefaultItems = config.elements.some(
      (el) =>
        (el.content === "INVOICE" ||
          el.content === "Your Company Name" ||
          el.content === "Thank you for your business!") &&
        el.type === "textbox"
    );
    if (hasOldDefaultItems || config.elements.length === 0) {
      config.elements = [
        {
          id: generateId(),
          type: "subtotal",
          alignment: "right",
        },
      ];
      config.textBlocks = [];
      config.tableBlocks = [];
    }

    if (!config.width) config.width = 210;
    if (!config.height) config.height = 297;
    return config;
  } catch {
    return null;
  }
}

export function clearCustomTemplate(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CUSTOM_TEMPLATE_STORAGE_KEY);
}

export function exportCustomTemplateAsJson(config: CustomTemplateConfig): void {
  if (typeof window === "undefined") return;
  const jsonStr = JSON.stringify(config, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  const cleanName = (config.name || "custom-template")
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-");
  a.download = `${cleanName}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function importCustomTemplateFromJson(file: File): Promise<CustomTemplateConfig> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);
        if (!parsed || typeof parsed !== "object") {
          throw new Error("Invalid template file format.");
        }
        const textBlocks = Array.isArray(parsed.textBlocks) ? parsed.textBlocks : [];
        const tableBlocks = Array.isArray(parsed.tableBlocks) ? parsed.tableBlocks : [];
        const elements = Array.isArray(parsed.elements)
          ? parsed.elements
          : [
              ...textBlocks.map((tb: any) => ({
                id: tb.id || generateId(),
                type: "textbox" as const,
                alignment: tb.alignment || "left",
                label: tb.label,
                content: tb.content,
                fontSize: tb.fontSize || 16,
                fontWeight: tb.fontWeight || "normal",
                color: tb.color,
              })),
              ...tableBlocks.map((tab: any) => ({
                id: tab.id || generateId(),
                type: "table" as const,
                alignment: tab.alignment || "center",
                columns: tab.columns || ["Item", "Qty", "Price", "Total"],
              })),
            ];

        const validated: CustomTemplateConfig = {
          id: parsed.id || generateId(),
          name: parsed.name || "Imported Template",
          width: Number(parsed.width) || 210,
          height: Number(parsed.height) || 297,
          backgroundImage: parsed.backgroundImage || null,
          backgroundColor: parsed.backgroundColor || "#ffffff",
          textColor: parsed.textColor || "#0f172a",
          accentColor: parsed.accentColor || "#4f46e5",
          pdfFilename: typeof parsed.pdfFilename === "string" ? parsed.pdfFilename : "",
          elements,
          textBlocks,
          tableBlocks,
          createdAt: parsed.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        resolve(validated);
      } catch (err) {
        reject(err instanceof Error ? err : new Error("Failed to parse JSON template"));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsText(file);
  });
}

