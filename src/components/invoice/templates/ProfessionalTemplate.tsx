import {
  BusinessBlock,
  CustomerBlock,
  FooterBlock,
  ItemsTable,
  TotalsBlock,
  type TemplateProps,
} from "../InvoicePreview";
import { formatDate } from "@/lib/invoice/currency";

export function ProfessionalTemplate(props: TemplateProps) {
  const { invoice } = props;
  const vis = invoice.fieldVisibility;

  return (
    <div>
      <div className="bg-slate-800 px-6 py-6 sm:px-8 text-white" style={{ backgroundColor: "#1e293b", color: "#ffffff" }}>
        <div className="flex items-start justify-between gap-6" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <BusinessBlock invoice={invoice} className="[&_*]:text-white [&_.text-slate-600]:text-slate-300 [&_.text-slate-900]:text-white" />
          <div className="text-right shrink-0" style={{ textAlign: "right", flexShrink: 0 }}>
            {vis.invoiceTitle && (
              <h1 className="text-2xl font-bold tracking-wide uppercase" style={{ color: "#ffffff" }}>
                {invoice.invoiceInfo.invoiceTitle || "INVOICE"}
              </h1>
            )}
            <div className="mt-2 text-sm text-slate-300" style={{ color: "#cbd5e1" }}>
              {invoice.invoiceInfo.invoiceNumber}
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 sm:px-8">
        <div className="flex items-start justify-between gap-8" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <CustomerBlock invoice={invoice} className="flex-1" />
          <div className="shrink-0 rounded-lg bg-slate-50 p-4 text-sm" style={{ backgroundColor: "#f8fafc", borderRadius: "8px", padding: "16px", flexShrink: 0 }}>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2" style={{ display: "grid", gridTemplateColumns: "auto auto", columnGap: "24px", rowGap: "8px" }}>
              <span className="text-slate-500">Invoice Date</span>
              <span className="font-medium text-slate-900">
                {formatDate(invoice.invoiceInfo.invoiceDate)}
              </span>
              {vis.dueDate && (
                <>
                  <span className="text-slate-500">Due Date</span>
                  <span className="font-medium text-slate-900">
                    {formatDate(invoice.invoiceInfo.dueDate)}
                  </span>
                </>
              )}
              <span className="text-slate-500">Currency</span>
              <span className="font-medium text-slate-900">
                {invoice.invoiceInfo.currency}
              </span>
            </div>
          </div>
        </div>

        <ItemsTable {...props} />
        <TotalsBlock {...props} className="mt-6" />
        <FooterBlock invoice={invoice} />
      </div>
    </div>
  );
}
