"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Section } from "@/components/ui/Section";
import { Toggle } from "@/components/ui/Toggle";
import { formatCurrency } from "@/lib/invoice/currency";
import type {
  FieldVisibility,
  Invoice,
  InvoiceCalculation,
  InvoiceItem,
  TableLabels,
} from "@/lib/invoice/types";
import { getFieldError } from "@/lib/invoice/validation";
import type { ValidationError } from "@/lib/invoice/types";

interface ItemsFormProps {
  invoice: Invoice;
  calculation: InvoiceCalculation;
  errors: ValidationError[];
  onUpdateItem: (
    id: string,
    field: keyof InvoiceItem,
    value: string | number,
  ) => void;
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
  onDuplicateItem: (id: string) => void;
  onToggle: (field: keyof FieldVisibility) => void;
  onUpdateTableLabel: (field: keyof TableLabels, value: string) => void;
  onSetTableLabels: (labels: TableLabels) => void;
}

const PRESET_COLUMNS: { name: string; labels: TableLabels }[] = [
  {
    name: "Standard",
    labels: {
      item: "Item",
      quantity: "Qty",
      unitPrice: "Price",
      discount: "Discount",
      tax: "Tax",
      total: "Total",
    },
  },
  {
    name: "Hours & Rate",
    labels: {
      item: "Description",
      quantity: "Hours",
      unitPrice: "Rate",
      discount: "Discount",
      tax: "Tax",
      total: "Amount",
    },
  },
  {
    name: "Products",
    labels: {
      item: "Product",
      quantity: "Quantity",
      unitPrice: "Unit Price",
      discount: "Discount",
      tax: "Tax",
      total: "Total",
    },
  },
  {
    name: "Services",
    labels: {
      item: "Service",
      quantity: "Units",
      unitPrice: "Price",
      discount: "Discount",
      tax: "Tax",
      total: "Amount",
    },
  },
];

function parseNumber(value: string): number {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function ItemsForm({
  invoice,
  calculation,
  errors,
  onUpdateItem,
  onAddItem,
  onRemoveItem,
  onDuplicateItem,
  onToggle,
  onUpdateTableLabel,
  onSetTableLabels,
}: ItemsFormProps) {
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
  const itemsError = getFieldError(errors, "items");
  const [showLabelCustomizer, setShowLabelCustomizer] = useState(false);

  return (
    <Section title="Items & Services" description="Add line items and customize table column titles">
      {/* Column controls: visibility and label customizer toggle */}
      <div className="mb-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Columns:
            </span>
            <Toggle checked={vis.itemTax} onChange={() => onToggle("itemTax")} label="Tax" />
            <Toggle checked={vis.itemDiscount} onChange={() => onToggle("itemDiscount")} label="Discount" />
          </div>
          <button
            type="button"
            onClick={() => setShowLabelCustomizer((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-indigo-600"
          >
            <svg
              className={`h-3.5 w-3.5 transition-transform ${showLabelCustomizer ? "rotate-90 text-indigo-600" : "text-slate-400"}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span>Edit Column Titles ({labels.item}, {labels.quantity}, {labels.unitPrice}, {labels.total})</span>
          </button>
        </div>

        {/* Expandable column titles editor */}
        {showLabelCustomizer && (
          <div className="mt-3 space-y-3 border-t border-slate-200 pt-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-slate-500">Presets:</span>
              {PRESET_COLUMNS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => onSetTableLabels(preset.labels)}
                  className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600 shadow-xs hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  {preset.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Item / Name Title</label>
                <Input
                  className="h-8 text-xs"
                  value={labels.item}
                  onChange={(e) => onUpdateTableLabel("item", e.target.value)}
                  placeholder="Item"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Quantity Title</label>
                <Input
                  className="h-8 text-xs"
                  value={labels.quantity}
                  onChange={(e) => onUpdateTableLabel("quantity", e.target.value)}
                  placeholder="Qty"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Price Title</label>
                <Input
                  className="h-8 text-xs"
                  value={labels.unitPrice}
                  onChange={(e) => onUpdateTableLabel("unitPrice", e.target.value)}
                  placeholder="Price"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Total Title</label>
                <Input
                  className="h-8 text-xs"
                  value={labels.total}
                  onChange={(e) => onUpdateTableLabel("total", e.target.value)}
                  placeholder="Total"
                />
              </div>
              {vis.itemDiscount && (
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Discount Title</label>
                  <Input
                    className="h-8 text-xs"
                    value={labels.discount}
                    onChange={(e) => onUpdateTableLabel("discount", e.target.value)}
                    placeholder="Discount"
                  />
                </div>
              )}
              {vis.itemTax && (
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Tax Title</label>
                  <Input
                    className="h-8 text-xs"
                    value={labels.tax}
                    onChange={(e) => onUpdateTableLabel("tax", e.target.value)}
                    placeholder="Tax"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {itemsError && (
        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {itemsError}
        </p>
      )}

      <div className="space-y-4">
        {invoice.items.map((item, index) => {
          const line = calculation.lines[index];
          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">
                  {labels.item || "Item"} {index + 1}
                </span>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    className="px-2 py-1 text-xs"
                    onClick={() => onDuplicateItem(item.id)}
                  >
                    Duplicate
                  </Button>
                  {invoice.items.length > 1 && (
                    <Button
                      variant="ghost"
                      className="px-2 py-1 text-xs text-red-600"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div className="sm:col-span-2 lg:col-span-3">
                  <Input
                    label={labels.item || "Item / Service Name"}
                    required
                    value={item.name}
                    onChange={(e) => onUpdateItem(item.id, "name", e.target.value)}
                    error={getFieldError(errors, `items.${index}.name`)}
                    placeholder="Web design services"
                  />
                </div>
                <Input
                  label={labels.quantity || "Quantity"}
                  type="number"
                  min="0"
                  step="any"
                  value={item.quantity || ""}
                  onChange={(e) =>
                    onUpdateItem(item.id, "quantity", parseNumber(e.target.value))
                  }
                  error={getFieldError(errors, `items.${index}.quantity`)}
                />
                <Input
                  label={labels.unitPrice || "Unit Price"}
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.unitPrice || ""}
                  onChange={(e) =>
                    onUpdateItem(item.id, "unitPrice", parseNumber(e.target.value))
                  }
                  error={getFieldError(errors, `items.${index}.unitPrice`)}
                />
                {vis.itemDiscount && (
                  <Input
                    label={labels.discount || "Discount"}
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.discount || ""}
                    onChange={(e) =>
                      onUpdateItem(item.id, "discount", parseNumber(e.target.value))
                    }
                    error={getFieldError(errors, `items.${index}.discount`)}
                  />
                )}
                {vis.itemTax && (
                  <Input
                    label={labels.tax || "Tax"}
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.tax || ""}
                    onChange={(e) =>
                      onUpdateItem(item.id, "tax", parseNumber(e.target.value))
                    }
                    error={getFieldError(errors, `items.${index}.tax`)}
                  />
                )}
                <div className="flex items-end">
                  <div className="w-full rounded-lg bg-white px-3 py-2.5 text-sm">
                    <span className="text-slate-500">{labels.total || "Line Total"}: </span>
                    <span className="font-semibold tabular-nums text-slate-900">
                      {formatCurrency(line?.lineTotal ?? 0, currency)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Button variant="secondary" className="mt-4 w-full sm:w-auto" onClick={onAddItem}>
        + Add Item
      </Button>
    </Section>
  );
}
