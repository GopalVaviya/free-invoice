"use client";

import { Input } from "@/components/ui/Input";
import { Section } from "@/components/ui/Section";
import { Toggle } from "@/components/ui/Toggle";
import { formatCurrency } from "@/lib/invoice/currency";
import type { FieldVisibility, Invoice, InvoiceCalculation } from "@/lib/invoice/types";
import { getFieldError } from "@/lib/invoice/validation";
import type { ValidationError } from "@/lib/invoice/types";

interface TotalsFormProps {
  invoice: Invoice;
  calculation: InvoiceCalculation;
  errors: ValidationError[];
  onUpdate: (field: keyof Invoice["totals"], value: number) => void;
  onToggle: (field: keyof FieldVisibility) => void;
}

function parseNumber(value: string): number {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function TotalsForm({
  invoice,
  calculation,
  errors,
  onUpdate,
  onToggle,
}: TotalsFormProps) {
  const { currency } = invoice.invoiceInfo;
  const vis = invoice.fieldVisibility;

  return (
    <Section
      title="Tax & Totals"
      description="Invoice-level tax and discount"
      defaultOpen={false}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={!vis.invoiceTax ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Tax Rate (%)</span>
            <Toggle checked={vis.invoiceTax} onChange={() => onToggle("invoiceTax")} />
          </div>
          {vis.invoiceTax && (
            <Input
              type="number"
              min="0"
              step="0.01"
              value={invoice.totals.taxRate}
              onChange={(e) => onUpdate("taxRate", parseNumber(e.target.value))}
              error={getFieldError(errors, "totals.taxRate")}
              hint="Applied on subtotal after discounts"
            />
          )}
        </div>

        <div className={!vis.invoiceDiscount ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Invoice Discount (%)</span>
            <Toggle checked={vis.invoiceDiscount} onChange={() => onToggle("invoiceDiscount")} />
          </div>
          {vis.invoiceDiscount && (
            <Input
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={invoice.totals.invoiceDiscount || ""}
              onChange={(e) =>
                onUpdate("invoiceDiscount", parseNumber(e.target.value))
              }
              error={getFieldError(errors, "totals.invoiceDiscount")}
              hint="Discount percentage applied on subtotal"
            />
          )}
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-indigo-50 p-5">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span className="tabular-nums">
              {formatCurrency(calculation.subtotal, currency)}
            </span>
          </div>
          {vis.itemDiscount && calculation.totalItemDiscount > 0 && (
            <div className="flex justify-between text-slate-600">
              <span>Item Discounts</span>
              <span className="tabular-nums">
                −{formatCurrency(calculation.totalItemDiscount, currency)}
              </span>
            </div>
          )}
          {vis.invoiceDiscount && calculation.invoiceDiscount > 0 && (
            <div className="flex justify-between text-slate-600">
              <span>Invoice Discount ({invoice.totals.invoiceDiscount}%)</span>
              <span className="tabular-nums">
                −{formatCurrency(calculation.invoiceDiscount, currency)}
              </span>
            </div>
          )}
          {vis.invoiceTax && calculation.taxAmount > 0 && (
            <div className="flex justify-between text-slate-600">
              <span>Tax ({invoice.totals.taxRate}%)</span>
              <span className="tabular-nums">
                {formatCurrency(calculation.taxAmount, currency)}
              </span>
            </div>
          )}
          <div className="flex justify-between border-t border-indigo-200 pt-3 text-lg font-bold text-indigo-900">
            <span>Grand Total</span>
            <span className="tabular-nums">
              {formatCurrency(calculation.grandTotal, currency)}
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
}
