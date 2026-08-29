import {
  BusinessBlock,
  CustomerBlock,
  FooterBlock,
  ItemsTable,
  TotalsBlock,
  type TemplateProps,
} from "../InvoicePreview";
import { formatDate } from "@/lib/invoice/currency";

export function MinimalTemplate(props: TemplateProps) {
  const { invoice } = props;
  const vis = invoice.fieldVisibility;

  return (
    <div className="p-6 sm:p-8" style={{ padding: "32px" }}>
      <div className="flex items-start justify-between gap-6" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <BusinessBlock invoice={invoice} />
        <div className="text-right shrink-0" style={{ textAlign: "right", flexShrink: 0 }}>
          {vis.invoiceTitle && (
            <h1 className="text-3xl font-light tracking-tight text-slate-900 uppercase" style={{ fontSize: "1.875rem", fontWeight: 300 }}>
              {invoice.invoiceInfo.invoiceTitle || "INVOICE"}
            </h1>
          )}
          <div className="mt-3 space-y-1 text-sm text-slate-600" style={{ marginTop: "12px", color: "#475569" }}>
            <div>
              <span className="text-slate-400" style={{ color: "#94a3b8" }}># </span>
              {invoice.invoiceInfo.invoiceNumber}
            </div>
            <div>Date: {formatDate(invoice.invoiceInfo.invoiceDate)}</div>
            {vis.dueDate && invoice.invoiceInfo.dueDate && (
              <div>Due: {formatDate(invoice.invoiceInfo.dueDate)}</div>
            )}
          </div>
        </div>
      </div>

      <CustomerBlock invoice={invoice} className="mt-10" style={{ marginTop: "40px" }} />
      <ItemsTable {...props} variant="minimal" />
      <TotalsBlock {...props} className="mt-6" />
      <FooterBlock invoice={invoice} />
    </div>
  );
}
