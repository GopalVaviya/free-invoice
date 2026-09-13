export type InvoiceTemplate =
  | "minimal"
  | "professional"
  | "corporate"
  | "creative"
  | "classic"
  | "custom";

export type TextAlignment = "left" | "center" | "right";

export interface TemplateTextBlock {
  id: string;
  label: string; // e.g., "Invoice Title", "Business Name", "Custom Note"
  content: string; // User-entered text or template variable placeholder
  alignment: TextAlignment;
  fontSize: number; // px
  fontWeight: "normal" | "medium" | "bold";
  color?: string; // hex color e.g. "#1e293b"
}

export interface TemplateTableBlock {
  id: string;
  alignment: TextAlignment;
  columns: string[]; // ["Item", "Qty", "Price", "Total"]
}

export type TemplateElementType = "textbox" | "image" | "table" | "subtotal";

export interface TemplateElement {
  id: string;
  type: TemplateElementType;
  alignment: TextAlignment;
  // Textbox fields:
  label?: string;
  content?: string;
  fontSize?: number;
  fontWeight?: "normal" | "medium" | "bold";
  color?: string;
  // Image fields:
  imageUrl?: string | null;
  width?: number;
  height?: number;
  // Table fields:
  columns?: string[];
  tableTitle?: string;
  items?: InvoiceItem[];
  tableLabels?: TableLabels;
  fieldVisibility?: {
    itemTax?: boolean;
    itemDiscount?: boolean;
  };
}

export interface CustomTemplateConfig {
  id: string;
  name: string;
  width: number; // mm (e.g., 210 for A4)
  height: number; // mm (e.g., 297 for A4)
  backgroundImage: string | null; // data URL or image url
  backgroundColor: string; // default "#ffffff"
  textColor: string; // default "#0f172a"
  accentColor: string; // default "#4f46e5"
  pdfFilename?: string; // custom download PDF file name
  elements: TemplateElement[];
  textBlocks: TemplateTextBlock[];
  tableBlocks: TemplateTableBlock[];
  createdAt: string;
  updatedAt: string;
}

/** Any valid ISO 4217 currency code (e.g. "USD", "EUR", "INR") */
export type CurrencyCode = string;

export interface FieldVisibility {
  invoiceTitle: boolean;
  businessName: boolean;
  customerName: boolean;
  businessEmail: boolean;
  businessPhone: boolean;
  businessAddress: boolean;
  businessCity: boolean;
  businessState: boolean;
  businessZip: boolean;
  businessCountry: boolean;
  businessWebsite: boolean;
  businessLogo: boolean;
  customerEmail: boolean;
  customerPhone: boolean;
  customerAddress: boolean;
  customerCity: boolean;
  customerState: boolean;
  customerZip: boolean;
  customerCountry: boolean;
  dueDate: boolean;
  paymentTerms: boolean;
  itemTax: boolean;
  itemDiscount: boolean;
  invoiceTax: boolean;
  invoiceDiscount: boolean;
  notes: boolean;
  signature: boolean;
}

export interface BusinessInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  website: string;
  logo: string | null;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface InvoiceMeta {
  invoiceTitle?: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  currency: CurrencyCode;
}

export interface InvoiceItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  tax: number;
  discount: number;
}

export interface InvoiceTotals {
  taxRate: number;
  invoiceDiscount: number;
}

export interface AdditionalInfo {
  paymentTerms: string;
  notes: string;
  signature: string | null;
}

export interface TableLabels {
  item: string;
  quantity: string;
  unitPrice: string;
  discount: string;
  tax: string;
  total: string;
}

export interface Invoice {
  business: BusinessInfo;
  customer: CustomerInfo;
  invoiceInfo: InvoiceMeta;
  items: InvoiceItem[];
  totals: InvoiceTotals;
  additional: AdditionalInfo;
  template: InvoiceTemplate;
  fieldVisibility: FieldVisibility;
  tableLabels: TableLabels;
  customConfig?: CustomTemplateConfig;
}

export interface LineCalculation {
  id: string;
  baseAmount: number;
  lineTotal: number;
}

export interface InvoiceCalculation {
  lines: LineCalculation[];
  subtotal: number;
  totalItemDiscount: number;
  totalItemTax: number;
  invoiceDiscount: number;
  taxableAmount: number;
  taxAmount: number;
  grandTotal: number;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}
