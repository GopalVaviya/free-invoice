"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { Section } from "@/components/ui/Section";
import { Toggle } from "@/components/ui/Toggle";
import { getCurrencies } from "@/lib/invoice/currency";
import type { FieldVisibility, Invoice } from "@/lib/invoice/types";
import { getFieldError } from "@/lib/invoice/validation";
import type { ValidationError } from "@/lib/invoice/types";

interface InvoiceDetailsFormProps {
  invoice: Invoice;
  errors: ValidationError[];
  onUpdate: (field: keyof Invoice["invoiceInfo"], value: string) => void;
  onToggle: (field: keyof FieldVisibility) => void;
}

const TITLE_PRESETS = [
  "INVOICE",
  "TAX INVOICE",
  "PROFORMA INVOICE",
  "RECEIPT",
  "ESTIMATE",
  "BILL",
  "QUOTE",
];

export function InvoiceDetailsForm({
  invoice,
  errors,
  onUpdate,
  onToggle,
}: InvoiceDetailsFormProps) {
  const { invoiceInfo } = invoice;
  const vis = invoice.fieldVisibility;
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [currencySearch, setCurrencySearch] = useState("");
  const currencyRef = useRef<HTMLDivElement>(null);

  const currencies = useMemo(() => getCurrencies(), []);

  const selectedCurrency = useMemo(
    () =>
      currencies.find((c) => c.code === invoiceInfo.currency) || {
        code: invoiceInfo.currency,
        name: invoiceInfo.currency,
        symbol: invoiceInfo.currency,
        popular: false,
      },
    [currencies, invoiceInfo.currency],
  );

  const filteredCurrencies = useMemo(() => {
    if (!currencySearch.trim()) return currencies;
    const q = currencySearch.toLowerCase();
    return currencies.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q),
    );
  }, [currencies, currencySearch]);

  const popularCurrencies = filteredCurrencies.filter((c) => c.popular);
  const otherCurrencies = filteredCurrencies.filter((c) => !c.popular);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        currencyRef.current &&
        !currencyRef.current.contains(event.target as Node)
      ) {
        setIsCurrencyOpen(false);
      }
    }
    if (isCurrencyOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCurrencyOpen]);

  return (
    <Section title="Invoice Details" description="Title, number, dates, and currency">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={`sm:col-span-2 space-y-2 ${!vis.invoiceTitle ? "opacity-40" : ""}`}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Document Title / Name</span>
            <Toggle checked={vis.invoiceTitle} onChange={() => onToggle("invoiceTitle")} />
          </div>
          {vis.invoiceTitle && (
            <>
              <Input
                placeholder="INVOICE"
                value={invoiceInfo.invoiceTitle ?? "INVOICE"}
                onChange={(e) => onUpdate("invoiceTitle", e.target.value)}
                hint="Customize the header title displayed on your document"
              />
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="text-xs font-medium text-slate-400">Presets:</span>
                {TITLE_PRESETS.map((preset) => {
                  const currentTitle = (invoiceInfo.invoiceTitle || "INVOICE").trim().toUpperCase();
                  const isActive = currentTitle === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onUpdate("invoiceTitle", preset)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        <Input
          label="Invoice Number"
          required
          value={invoiceInfo.invoiceNumber}
          onChange={(e) => onUpdate("invoiceNumber", e.target.value)}
          error={getFieldError(errors, "invoiceInfo.invoiceNumber")}
        />

        <div ref={currencyRef} className="relative flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">
            Currency
          </label>
          <button
            type="button"
            onClick={() => {
              setIsCurrencyOpen((prev) => !prev);
              setCurrencySearch("");
            }}
            className="flex h-10 w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-900 shadow-sm transition-colors hover:border-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <span className="truncate">
              <span className="font-semibold text-slate-900">
                {selectedCurrency.code}
              </span>
              <span className="ml-2 text-slate-500">
                {selectedCurrency.symbol} — {selectedCurrency.name}
              </span>
            </span>
            <svg
              className={`ml-2 h-4 w-4 shrink-0 text-slate-400 transition-transform ${isCurrencyOpen ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {isCurrencyOpen && (
            <div className="absolute left-0 top-full z-50 mt-1.5 w-full min-w-[280px] rounded-xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-black/5">
              <input
                type="text"
                autoFocus
                placeholder="Search currency code, symbol, or country..."
                value={currencySearch}
                onChange={(e) => setCurrencySearch(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />

              <div className="mt-2 max-h-56 overflow-y-auto space-y-1 pr-1 text-sm">
                {popularCurrencies.length > 0 && (
                  <div>
                    <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Popular
                    </div>
                    {popularCurrencies.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          onUpdate("currency", c.code);
                          setIsCurrencyOpen(false);
                          setCurrencySearch("");
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors ${
                          c.code === invoiceInfo.currency
                            ? "bg-indigo-50 font-medium text-indigo-700"
                            : "text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <span>
                          <span className="font-semibold">{c.code}</span>
                          <span className="ml-2 text-slate-500">{c.name}</span>
                        </span>
                        <span className="font-medium text-slate-400">
                          {c.symbol}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {otherCurrencies.length > 0 && (
                  <div>
                    <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      All Currencies
                    </div>
                    {otherCurrencies.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          onUpdate("currency", c.code);
                          setIsCurrencyOpen(false);
                          setCurrencySearch("");
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors ${
                          c.code === invoiceInfo.currency
                            ? "bg-indigo-50 font-medium text-indigo-700"
                            : "text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <span>
                          <span className="font-semibold">{c.code}</span>
                          <span className="ml-2 text-slate-500">{c.name}</span>
                        </span>
                        <span className="font-medium text-slate-400">
                          {c.symbol}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {filteredCurrencies.length === 0 && (
                  <div className="py-4 text-center text-xs text-slate-400">
                    No matching currencies found
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <Input
          label="Invoice Date"
          type="date"
          required
          value={invoiceInfo.invoiceDate}
          onChange={(e) => onUpdate("invoiceDate", e.target.value)}
          error={getFieldError(errors, "invoiceInfo.invoiceDate")}
        />

        <div className={!vis.dueDate ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Due Date</span>
            <Toggle checked={vis.dueDate} onChange={() => onToggle("dueDate")} />
          </div>
          {vis.dueDate && (
            <Input
              type="date"
              value={invoiceInfo.dueDate}
              onChange={(e) => onUpdate("dueDate", e.target.value)}
            />
          )}
        </div>
      </div>
    </Section>
  );
}
