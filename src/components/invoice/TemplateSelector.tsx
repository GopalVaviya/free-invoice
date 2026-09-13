"use client";

import type { InvoiceTemplate } from "@/lib/invoice/types";

const TEMPLATES: {
  id: InvoiceTemplate;
  name: string;
  description: string;
  preview: string;
}[] = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean & modern line styling",
    preview: "bg-white border-2 border-slate-900",
  },
  {
    id: "professional",
    name: "Professional",
    description: "Structured slate corporate header",
    preview: "bg-slate-800",
  },
];

interface TemplateSelectorProps {
  selected: InvoiceTemplate;
  onSelect: (template: InvoiceTemplate) => void;
}

export function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Invoice Template</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Choose from 2 professional styles for your invoice
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {TEMPLATES.map((template) => (
          <button
            key={template.id}
            type="button"
            onClick={() => onSelect(template.id)}
            className={`flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all text-left ${
              selected === template.id
                ? "border-indigo-600 bg-indigo-50 ring-2 ring-indigo-600/20"
                : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <div
              className={`h-14 w-full rounded-lg ${template.preview} shadow-inner flex items-center justify-center`}
            />
            <div className="w-full text-center">
              <div className="text-sm font-semibold text-slate-900">
                {template.name}
              </div>
              <div className="text-[11px] leading-tight text-slate-500 mt-0.5">{template.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
