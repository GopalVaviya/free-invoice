"use client";

import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Section } from "@/components/ui/Section";
import { Toggle } from "@/components/ui/Toggle";
import { readFileAsDataUrl } from "@/lib/invoice/defaults";
import type { FieldVisibility, Invoice } from "@/lib/invoice/types";

interface AdditionalFormProps {
  invoice: Invoice;
  onUpdate: (field: keyof Invoice["additional"], value: string | null) => void;
  onToggle: (field: keyof FieldVisibility) => void;
}

export function AdditionalForm({ invoice, onUpdate, onToggle }: AdditionalFormProps) {
  const { additional } = invoice;
  const vis = invoice.fieldVisibility;

  async function handleSignatureChange(file: File | null) {
    if (!file) {
      onUpdate("signature", null);
      return;
    }
    if (!file.type.startsWith("image/")) return;
    const dataUrl = await readFileAsDataUrl(file);
    onUpdate("signature", dataUrl);
  }

  return (
    <Section
      title="Additional Information"
      description="Payment terms, notes, and signature"
      defaultOpen={false}
    >
      <div className="grid gap-4">
        <div className={!vis.paymentTerms ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Payment Terms</span>
            <Toggle checked={vis.paymentTerms} onChange={() => onToggle("paymentTerms")} />
          </div>
          {vis.paymentTerms && (
            <Input
              value={additional.paymentTerms}
              onChange={(e) => onUpdate("paymentTerms", e.target.value)}
              placeholder="Net 30 / Due on receipt"
            />
          )}
        </div>

        <div className={!vis.notes ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Notes</span>
            <Toggle checked={vis.notes} onChange={() => onToggle("notes")} />
          </div>
          {vis.notes && (
            <Textarea
              value={additional.notes}
              onChange={(e) => onUpdate("notes", e.target.value)}
              placeholder="Thank you for your business!"
            />
          )}
        </div>

        <div className={!vis.signature ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Signature</span>
            <Toggle checked={vis.signature} onChange={() => onToggle("signature")} />
          </div>
          {vis.signature && (
            <div className="flex flex-wrap items-center gap-3">
              {additional.signature && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={additional.signature}
                  alt="Signature"
                  className="h-12 max-w-[140px] rounded border border-slate-200 object-contain"
                />
              )}
              <label className="cursor-pointer rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-600 transition-colors hover:border-indigo-400 hover:bg-indigo-50">
                Upload signature
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleSignatureChange(e.target.files?.[0] ?? null)
                  }
                />
              </label>
              {additional.signature && (
                <button
                  type="button"
                  onClick={() => onUpdate("signature", null)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Remove
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
