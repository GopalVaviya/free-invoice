import {
  BusinessBlock,
  CustomerBlock,
  FooterBlock,
  ItemsTable,
  TotalsBlock,
  type TemplateProps,
} from "../InvoicePreview";
import { formatDate } from "@/lib/invoice/currency";

export function CreativeTemplate(props: TemplateProps) {
  const { invoice } = props;
  const vis = invoice.fieldVisibility;

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#0f172a" }}>
      {/* Creative Gradient Header */}
      <div
        className="px-8 py-8"
        style={{
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #9333ea 100%)",
          color: "#ffffff",
          position: "relative",
        }}
      >
        <div
          className="flex items-start justify-between gap-6"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}
        >
          <BusinessBlock
            invoice={invoice}
            className="[&_*]:text-white [&_.text-slate-600]:text-indigo-100 [&_.text-slate-900]:text-white"
          />
          <div className="text-right shrink-0" style={{ textAlign: "right", flexShrink: 0 }}>
            {vis.invoiceTitle && (
              <h1
                className="text-3xl font-black tracking-tight uppercase"
                style={{ color: "#ffffff", letterSpacing: "-0.02em" }}
              >
                {invoice.invoiceInfo.invoiceTitle || "INVOICE"}
              </h1>
            )}
            <div
              className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                backdropFilter: "blur(4px)",
                color: "#ffffff",
              }}
            >
              #{invoice.invoiceInfo.invoiceNumber}
            </div>
            <div className="mt-2 text-xs text-indigo-100" style={{ color: "#e0e7ff" }}>
              Issued: {formatDate(invoice.invoiceInfo.invoiceDate)}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative accent wave/bar */}
      <div
        style={{
          height: "6px",
          background: "linear-gradient(90deg, #ec4899, #8b5cf6, #3b82f6)",
        }}
      />

      <div className="px-8 py-6" style={{ padding: "28px 32px" }}>
        {/* Customer info & dates row */}
        <div
          className="flex items-start justify-between gap-8 mb-6"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}
        >
          <div
            className="flex-1 rounded-xl p-5"
            style={{
              backgroundColor: "#f5f3ff",
              border: "1px solid #ddd6fe",
              borderRadius: "12px",
            }}
          >
            <CustomerBlock invoice={invoice} title="INVOICED TO" />
          </div>

          <div
            className="shrink-0 rounded-xl p-5 text-sm"
            style={{
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              minWidth: "210px",
            }}
          >
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2" style={{ color: "#4f46e5" }}>
              Key Details
            </div>
            <div
              className="space-y-1.5"
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="text-slate-500" style={{ color: "#64748b" }}>Date:</span>
                <span className="font-semibold text-slate-900">
                  {formatDate(invoice.invoiceInfo.invoiceDate)}
                </span>
              </div>
              {vis.dueDate && (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="text-slate-500" style={{ color: "#64748b" }}>Due Date:</span>
                  <span className="font-semibold text-slate-900">
                    {formatDate(invoice.invoiceInfo.dueDate)}
                  </span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="text-slate-500" style={{ color: "#64748b" }}>Currency:</span>
                <span className="font-semibold text-indigo-700" style={{ color: "#4338ca", fontWeight: 700 }}>
                  {invoice.invoiceInfo.currency}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <ItemsTable {...props} />

        {/* Totals */}
        <TotalsBlock {...props} className="mt-6" />

        {/* Footer */}
        <FooterBlock invoice={invoice} />
      </div>
    </div>
  );
}
