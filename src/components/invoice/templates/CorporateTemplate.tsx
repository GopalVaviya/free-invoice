import {
  BusinessBlock,
  CustomerBlock,
  FooterBlock,
  ItemsTable,
  TotalsBlock,
  type TemplateProps,
} from "../InvoicePreview";
import { formatDate } from "@/lib/invoice/currency";

export function CorporateTemplate(props: TemplateProps) {
  const { invoice } = props;
  const vis = invoice.fieldVisibility;

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0f172a" }}>
      {/* Top Banner with Corporate Navy & Gold accent border */}
      <div
        className="px-8 py-7"
        style={{
          backgroundColor: "#0f2744",
          color: "#ffffff",
          borderBottom: "4px solid #f59e0b",
        }}
      >
        <div
          className="flex items-start justify-between gap-6"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}
        >
          <BusinessBlock
            invoice={invoice}
            className="[&_*]:text-white [&_.text-slate-600]:text-slate-200 [&_.text-slate-900]:text-white"
          />
          <div className="text-right shrink-0" style={{ textAlign: "right", flexShrink: 0 }}>
            {vis.invoiceTitle && (
              <h1
                className="text-3xl font-extrabold tracking-wider uppercase"
                style={{ color: "#ffffff", letterSpacing: "0.08em" }}
              >
                {invoice.invoiceInfo.invoiceTitle || "INVOICE"}
              </h1>
            )}
            <div className="mt-2 text-sm font-semibold" style={{ color: "#fde68a" }}>
              #{invoice.invoiceInfo.invoiceNumber}
            </div>
            <div className="mt-1 text-xs text-slate-300" style={{ color: "#cbd5e1" }}>
              ISSUED: {formatDate(invoice.invoiceInfo.invoiceDate)}
            </div>
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="px-8 py-6" style={{ padding: "28px 32px" }}>
        {/* Info Grid */}
        <div
          className="flex items-start justify-between gap-8 mb-6"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}
        >
          <div
            className="flex-1 rounded-lg p-4 border"
            style={{
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              padding: "16px",
            }}
          >
            <CustomerBlock invoice={invoice} title="INVOICED TO" />
          </div>

          <div
            className="shrink-0 rounded-lg p-4 text-sm border"
            style={{
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              padding: "16px",
              minWidth: "220px",
            }}
          >
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2" style={{ color: "#64748b" }}>
              Invoice Overview
            </div>
            <div
              className="grid grid-cols-2 gap-x-4 gap-y-1.5"
              style={{ display: "grid", gridTemplateColumns: "auto auto", columnGap: "16px", rowGap: "6px" }}
            >
              <span className="text-slate-500" style={{ color: "#64748b" }}>Date:</span>
              <span className="font-semibold text-slate-900" style={{ fontWeight: 600 }}>
                {formatDate(invoice.invoiceInfo.invoiceDate)}
              </span>
              {vis.dueDate && (
                <>
                  <span className="text-slate-500" style={{ color: "#64748b" }}>Due:</span>
                  <span className="font-semibold text-slate-900" style={{ fontWeight: 600 }}>
                    {formatDate(invoice.invoiceInfo.dueDate)}
                  </span>
                </>
              )}
              <span className="text-slate-500" style={{ color: "#64748b" }}>Currency:</span>
              <span className="font-semibold text-slate-900" style={{ fontWeight: 600 }}>
                {invoice.invoiceInfo.currency}
              </span>
            </div>
          </div>
        </div>

        {/* Table */}
        <ItemsTable {...props} />

        {/* Totals */}
        <TotalsBlock {...props} className="mt-6" />

        {/* Footer */}
        <FooterBlock invoice={invoice} />
      </div>
    </div>
  );
}
