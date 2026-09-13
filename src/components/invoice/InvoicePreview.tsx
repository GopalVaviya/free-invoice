import type { InvoiceCalculation } from "@/lib/invoice/types";
import type { Invoice } from "@/lib/invoice/types";
import { formatCurrency, formatDate } from "@/lib/invoice/currency";
import { MinimalTemplate } from "./templates/MinimalTemplate";
import { ProfessionalTemplate } from "./templates/ProfessionalTemplate";
import { CorporateTemplate } from "./templates/CorporateTemplate";
import { CreativeTemplate } from "./templates/CreativeTemplate";
import { ClassicTemplate } from "./templates/ClassicTemplate";
import { CustomTemplate } from "./templates/CustomTemplate";

interface InvoicePreviewProps {
  invoice: Invoice;
  calculation: InvoiceCalculation;
  previewRef?: React.RefObject<HTMLDivElement | null>;
}

export function InvoicePreview({
  invoice,
  calculation,
  previewRef,
}: InvoicePreviewProps) {
  const props = { invoice, calculation, formatCurrency, formatDate };

  const isCustom = invoice.template === "custom" && invoice.customConfig;
  const targetWidthPx = isCustom ? Math.round(invoice.customConfig!.width * 3.7795) : 794;
  const targetMinHeight = isCustom ? `${Math.round(invoice.customConfig!.height * 3.7795)}px` : "297mm";
  const customBg = isCustom ? (invoice.customConfig!.backgroundColor || "#ffffff") : "#ffffff";

  return (
    <div
      ref={previewRef}
      id="invoice-preview"
      className="invoice-preview-root mx-auto text-slate-900 print:shadow-none"
      style={{
        backgroundColor: customBg,
        minHeight: targetMinHeight,
        width: `${targetWidthPx}px`,
        minWidth: `${targetWidthPx}px`,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {invoice.template === "minimal" && <MinimalTemplate {...props} />}
      {invoice.template === "professional" && (
        <ProfessionalTemplate {...props} />
      )}
      {invoice.template === "corporate" && <CorporateTemplate {...props} />}
      {invoice.template === "creative" && <CreativeTemplate {...props} />}
      {invoice.template === "classic" && <ClassicTemplate {...props} />}
      {invoice.template === "custom" && <CustomTemplate {...props} />}
    </div>
  );
}

export type TemplateProps = {
  invoice: Invoice;
  calculation: InvoiceCalculation;
  formatCurrency: (amount: number, currency: Invoice["invoiceInfo"]["currency"]) => string;
  formatDate: (date: string) => string;
};

function AddressBlock({
  lines,
  className = "",
}: {
  lines: (string | null | undefined)[];
  className?: string;
}) {
  const filtered = lines.filter(Boolean);
  if (!filtered.length) return null;
  return (
    <div className={`text-sm leading-relaxed text-slate-600 ${className}`}>
      {filtered.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
    </div>
  );
}

export function BusinessBlock({
  invoice,
  className = "",
  style,
}: {
  invoice: Invoice;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { business, fieldVisibility: vis } = invoice;
  return (
    <div className={className} style={style}>
      {vis.businessLogo && business.logo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={business.logo}
          alt="Business logo"
          className="mb-3 object-contain"
          style={{ maxHeight: "64px", maxWidth: "180px", objectFit: "contain" }}
        />
      )}
      {vis.businessName && business.name && (
        <div className="font-semibold text-slate-900">{business.name}</div>
      )}
      <AddressBlock
        lines={[
          vis.businessAddress ? business.address : null,
          [
            vis.businessCity ? business.city : null,
            vis.businessState ? business.state : null,
            vis.businessZip ? business.zip : null,
          ].filter(Boolean).join(", ") || null,
          vis.businessCountry ? business.country : null,
          vis.businessEmail ? business.email : null,
          vis.businessPhone ? business.phone : null,
          vis.businessWebsite ? business.website : null,
        ]}
      />
    </div>
  );
}

export function CustomerBlock({
  invoice,
  title = "Bill To",
  className = "",
  style,
}: {
  invoice: Invoice;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { customer, fieldVisibility: vis } = invoice;
  const addressLines = [
    vis.customerAddress ? customer.address : null,
    [
      vis.customerCity ? customer.city : null,
      vis.customerState ? customer.state : null,
      vis.customerZip ? customer.zip : null,
    ].filter(Boolean).join(", ") || null,
    vis.customerCountry ? customer.country : null,
    vis.customerEmail ? customer.email : null,
    vis.customerPhone ? customer.phone : null,
  ].filter(Boolean);

  if ((!vis.customerName || !customer.name) && addressLines.length === 0) {
    return null;
  }

  return (
    <div className={className} style={style}>
      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </div>
      {vis.customerName && customer.name && (
        <div className="font-semibold text-slate-900">
          {customer.name}
        </div>
      )}
      <AddressBlock
        lines={[
          vis.customerAddress ? customer.address : null,
          [
            vis.customerCity ? customer.city : null,
            vis.customerState ? customer.state : null,
            vis.customerZip ? customer.zip : null,
          ].filter(Boolean).join(", ") || null,
          vis.customerCountry ? customer.country : null,
          vis.customerEmail ? customer.email : null,
          vis.customerPhone ? customer.phone : null,
        ]}
      />
    </div>
  );
}

export function ItemsTable({
  invoice,
  calculation,
  formatCurrency,
  variant = "default",
}: TemplateProps & { variant?: "default" | "minimal" }) {
  const { currency } = invoice.invoiceInfo;
  const vis = invoice.fieldVisibility;
  const labels = invoice.tableLabels || {
    item: "Item",
    quantity: "Qty",
    unitPrice: "Price",
    discount: "Discount",
    tax: "Tax",
    total: "Total",
  };
  const headerClass =
    variant === "minimal"
      ? "border-b-2 border-slate-900 text-left text-xs font-semibold uppercase text-slate-900"
      : "bg-slate-100 text-left text-xs font-semibold uppercase text-slate-600";

  const cellClass = "px-3 py-2.5 text-sm";

  return (
    <table className="mt-6 w-full border-collapse" style={{ width: "100%", borderCollapse: "collapse", marginTop: "24px" }}>
      <thead>
        <tr className={headerClass} style={variant === "minimal" ? { borderBottom: "2px solid #0f172a" } : { backgroundColor: "#f1f5f9" }}>
          <th className={`${cellClass} text-left`} style={{ padding: "10px 12px", textAlign: "left" }}>{labels.item || "Item"}</th>
          <th className={`${cellClass} text-right`} style={{ padding: "10px 12px", textAlign: "right" }}>{labels.quantity || "Qty"}</th>
          <th className={`${cellClass} text-right`} style={{ padding: "10px 12px", textAlign: "right" }}>{labels.unitPrice || "Price"}</th>
          {vis.itemDiscount && <th className={`${cellClass} text-right`} style={{ padding: "10px 12px", textAlign: "right" }}>{labels.discount || "Discount"}</th>}
          {vis.itemTax && <th className={`${cellClass} text-right`} style={{ padding: "10px 12px", textAlign: "right" }}>{labels.tax || "Tax"}</th>}
          <th className={`${cellClass} text-right`} style={{ padding: "10px 12px", textAlign: "right" }}>{labels.total || "Total"}</th>
        </tr>
      </thead>
      <tbody>
        {invoice.items.map((item, index) => {
          const line = calculation.lines[index];
          return (
            <tr
              key={`${item.id}-${index}`}
              className="border-b border-slate-100 break-inside-avoid"
              style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
            >
              <td className={cellClass}>
                <div className="font-medium text-slate-900">
                  {item.name || "—"}
                </div>
              </td>
              <td className={`${cellClass} text-right tabular-nums`}>
                {item.quantity}
              </td>
              <td className={`${cellClass} text-right tabular-nums`}>
                {formatCurrency(item.unitPrice, currency)}
              </td>
              {vis.itemDiscount && (
                <td className={`${cellClass} text-right tabular-nums`}>
                  {item.discount > 0 ? formatCurrency(item.discount, currency) : "—"}
                </td>
              )}
              {vis.itemTax && (
                <td className={`${cellClass} text-right tabular-nums`}>
                  {item.tax > 0 ? formatCurrency(item.tax, currency) : "—"}
                </td>
              )}
              <td className={`${cellClass} text-right tabular-nums font-medium`}>
                {formatCurrency(line?.lineTotal ?? 0, currency)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function TotalsBlock({
  invoice,
  calculation,
  formatCurrency,
  className = "",
  style,
}: TemplateProps & { className?: string; style?: React.CSSProperties }) {
  const { currency } = invoice.invoiceInfo;
  const vis = invoice.fieldVisibility;

  const rows = [
    { label: "Subtotal", value: calculation.subtotal, show: true },
    {
      label: "Item Discounts",
      value: -calculation.totalItemDiscount,
      show: vis.itemDiscount && calculation.totalItemDiscount > 0,
    },
    {
      label: "Item Tax",
      value: calculation.totalItemTax,
      show: vis.itemTax && calculation.totalItemTax > 0,
    },
    {
      label: `Invoice Discount (${invoice.totals.invoiceDiscount}%)`,
      value: -calculation.invoiceDiscount,
      show: vis.invoiceDiscount && (calculation.invoiceDiscount > 0 || invoice.totals.invoiceDiscount > 0),
    },
    {
      label: `Tax (${invoice.totals.taxRate}%)`,
      value: calculation.taxAmount,
      show: vis.invoiceTax && (calculation.taxAmount > 0 || invoice.totals.taxRate > 0),
    },
  ];

  return (
    <div
      className={`ml-auto w-full max-w-xs break-inside-avoid ${className}`}
      style={{
        marginLeft: "auto",
        width: "100%",
        maxWidth: "20rem",
        breakInside: "avoid",
        pageBreakInside: "avoid",
        ...style,
      }}
    >
      {rows
        .filter((row) => row.show)
        .map((row) => (
          <div
            key={row.label}
            className="flex justify-between border-b border-slate-100 py-2 text-sm"
            style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #f1f5f9", padding: "8px 0" }}
          >
            <span className="text-slate-600" style={{ color: "#475569" }}>{row.label}</span>
            <span className="tabular-nums font-medium text-slate-900" style={{ fontWeight: 500, color: "#0f172a" }}>
              {formatCurrency(Math.abs(row.value), currency)}
              {row.value < 0 ? " (−)" : ""}
            </span>
          </div>
        ))}
      <div className="mt-2 flex justify-between border-t-2 border-slate-900 pt-3" style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #0f172a", paddingTop: "12px", marginTop: "8px" }}>
        <span className="text-base font-bold text-slate-900" style={{ fontWeight: 700, color: "#0f172a", fontSize: "1rem" }}>Total</span>
        <span className="text-base font-bold tabular-nums text-slate-900" style={{ fontWeight: 700, color: "#0f172a", fontSize: "1rem" }}>
          {formatCurrency(calculation.grandTotal, currency)}
        </span>
      </div>
    </div>
  );
}

export function FooterBlock({ invoice }: { invoice: Invoice }) {
  const { additional, fieldVisibility: vis } = invoice;
  const sections = [
    { title: "Payment Terms", content: additional.paymentTerms, visible: vis.paymentTerms },
    { title: "Notes", content: additional.notes, visible: vis.notes },
  ].filter((s) => s.visible && s.content?.trim());

  if (!sections.length && !(vis.signature && additional.signature)) return null;

  return (
    <div className="mt-8 space-y-4 border-t border-slate-200 pt-6">
      {sections.map((section) => (
        <div key={section.title}>
          <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {section.title}
          </div>
          <div className="whitespace-pre-wrap text-sm text-slate-600">
            {section.content}
          </div>
        </div>
      ))}
      {vis.signature && additional.signature && (
        <div className="pt-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={additional.signature}
            alt="Signature"
            className="object-contain"
            style={{ maxHeight: "64px", maxWidth: "160px", objectFit: "contain" }}
          />
          <div className="mt-1 text-xs text-slate-500">Authorized Signature</div>
        </div>
      )}
    </div>
  );
}
