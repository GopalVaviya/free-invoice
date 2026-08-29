import type { FieldVisibility, Invoice, InvoiceItem, TableLabels } from "./types";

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
    if ((parsed.template as string) === "modern") {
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
