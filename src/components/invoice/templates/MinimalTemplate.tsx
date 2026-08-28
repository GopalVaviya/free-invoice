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
    <div className="p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <BusinessBlock invoice={invoice} />
        <div className="text-right">
          {vis.invoiceTitle && (
            <h1 className="text-3xl font-light tracking-tight text-slate-900 uppercase">
              {invoice.invoiceInfo.invoiceTitle || "INVOICE"}
            </h1>
          )}
          <div className="mt-3 space-y-1 text-sm text-slate-600">
            <div>
              <span className="text-slate-400"># </span>
              {invoice.invoiceInfo.invoiceNumber}
            </div>
            <div>Date: {formatDate(invoice.invoiceInfo.invoiceDate)}</div>
            {vis.dueDate && invoice.invoiceInfo.dueDate && (
              <div>Due: {formatDate(invoice.invoiceInfo.dueDate)}</div>
            )}
          </div>
        </div>
      </div>

      <CustomerBlock invoice={invoice} className="mt-10" />
      <ItemsTable {...props} variant="minimal" />
      <TotalsBlock {...props} className="mt-6" />
      <FooterBlock invoice={invoice} />
    </div>
  );
}
