import {
  BusinessBlock,
  CustomerBlock,
  FooterBlock,
  ItemsTable,
  TotalsBlock,
  type TemplateProps,
} from "../InvoicePreview";
import { formatDate } from "@/lib/invoice/currency";

export function ClassicTemplate(props: TemplateProps) {
  const { invoice } = props;
  const vis = invoice.fieldVisibility;

  return (
    <div
      className="p-8"
      style={{
        padding: "36px",
        backgroundColor: "#ffffff",
        color: "#0f172a",
        fontFamily: "'Times New Roman', Times, Georgia, serif, system-ui",
      }}
    >
      {/* Formal Double Border Header Box */}
      <div
        style={{
          borderBottom: "3px double #1e293b",
          paddingBottom: "20px",
          marginBottom: "24px",
        }}
      >
        <div
          className="flex items-start justify-between gap-6"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}
        >
          <div>
            <BusinessBlock invoice={invoice} />
          </div>
          <div className="text-right shrink-0" style={{ textAlign: "right", flexShrink: 0 }}>
            {vis.invoiceTitle && (
              <h1
                className="text-3xl font-serif font-bold tracking-wider uppercase text-slate-900"
                style={{
                  fontSize: "2rem",
                  letterSpacing: "0.1em",
                  color: "#0f172a",
                  fontFamily: "Georgia, serif",
                }}
              >
                {invoice.invoiceInfo.invoiceTitle || "INVOICE"}
              </h1>
            )}
            <div
              className="mt-2 text-sm font-serif"
              style={{ color: "#475569", fontFamily: "Georgia, serif" }}
            >
              <strong>Invoice No:</strong> {invoice.invoiceInfo.invoiceNumber}
            </div>
            <div
              className="text-sm font-serif"
              style={{ color: "#475569", fontFamily: "Georgia, serif" }}
            >
              <strong>Date:</strong> {formatDate(invoice.invoiceInfo.invoiceDate)}
            </div>
            {vis.dueDate && (
              <div
                className="text-sm font-serif"
                style={{ color: "#475569", fontFamily: "Georgia, serif" }}
              >
                <strong>Due Date:</strong> {formatDate(invoice.invoiceInfo.dueDate)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Customer Info */}
      <div
        className="mb-6 p-4"
        style={{
          backgroundColor: "#fbfbfa",
          border: "1px solid #e2e8f0",
          borderRadius: "4px",
          marginBottom: "24px",
        }}
      >
        <CustomerBlock invoice={invoice} title="BILLING TO" />
      </div>

      {/* Table */}
      <div style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
        <ItemsTable {...props} variant="minimal" />
        <TotalsBlock {...props} className="mt-6" />
        <FooterBlock invoice={invoice} />
      </div>
    </div>
  );
}
