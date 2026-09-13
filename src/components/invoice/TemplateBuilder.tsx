"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { InvoicePreview } from "@/components/invoice/InvoicePreview";
import { useInvoiceState } from "@/hooks/useInvoiceState";
import { useTemplateBuilder } from "@/hooks/useTemplateBuilder";
import { generatePdfFromElement, printElement } from "@/lib/invoice/pdf";
import {
  createContractorPreset,
  createCorporatePreset,
  createDefaultTableLabels,
  createEmptyItem,
  createFreelancerPreset,
  generateId,
  readAndCompressImage,
  readFileAsDataUrl,
} from "@/lib/invoice/defaults";
import { calculateInvoice } from "@/lib/invoice/calculations";
import type {
  FieldVisibility,
  Invoice,
  InvoiceItem,
  InvoiceTemplate,
  TableLabels,
  TemplateElementType,
  TextAlignment,
} from "@/lib/invoice/types";
import { Input } from "@/components/ui/Input";
import { Toggle } from "@/components/ui/Toggle";
import { formatCurrency, getAllCurrencies } from "@/lib/invoice/currency";
import { ItemsForm } from "@/components/invoice/forms/ItemsForm";
import { validateInvoice } from "@/lib/invoice/validation";

function parseNumber(value: string): number {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function TemplateBuilder() {
  const {
    config,
    updateName,
    updateDimensions,
    setBackgroundImage,
    setBackgroundColor,
    setTextColor,
    setAccentColor,
    setPdfFilename,
    addElement,
    updateElement,
    removeElement,
    duplicateElement,
    moveElement,
    moveToPosition,
    resetConfig,
    loadPreset,
    saveStatus,
  } = useTemplateBuilder();

  const {
    invoice,
    calculation,
    hydrated,
    setTemplate,
    setCustomConfig,
    resetInvoice,
    updateInvoiceInfo,
    updateTotals,
    updateItem,
    addItem,
    removeItem,
    duplicateItem,
    toggleFieldVisibility,
    updateTableLabel,
    setTableLabels,
  } = useInvoiceState();

  const [selectedElementType, setSelectedElementType] = useState<TemplateElementType>("textbox");
  const [mobileView, setMobileView] = useState<"controls" | "preview">("controls");
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [isCompressingImg, setIsCompressingImg] = useState(false);

  const previewRef = useRef<HTMLDivElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const bgImageInputRef = useRef<HTMLInputElement>(null);

  const [previewScale, setPreviewScale] = useState(1);
  const [previewHeight, setPreviewHeight] = useState(1123);

  // Ensure template is always custom in TemplateBuilder and sync builder config
  useEffect(() => {
    if (invoice.template !== "custom") {
      setTemplate("custom");
    }
    setCustomConfig(config);
  }, [config, invoice.template, setTemplate, setCustomConfig]);

  // Dimension presets
  const applyPreset = (width: number, height: number) => {
    updateDimensions(width, height);
  };

  // Preview scaling calculation
  useEffect(() => {
    const container = previewContainerRef.current;
    if (!container) return;

    const baseWidth = Math.round(config.width * 3.7795);

    const updateScale = () => {
      const containerWidth = container.clientWidth;
      if (!containerWidth) return;
      const scale = Math.min(1, (containerWidth - 32) / baseWidth);
      setPreviewScale(Math.max(0.2, scale));

      if (previewRef.current) {
        setPreviewHeight(previewRef.current.offsetHeight || 1123);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(container);
    if (previewRef.current) observer.observe(previewRef.current);
    return () => observer.disconnect();
  }, [config.width, config.height, invoice.template, mobileView]);

  const tableElements = config.elements?.filter((el) => el.type === "table") || [];
  const hasTables = tableElements.length > 0;
  const allCombinedItems: InvoiceItem[] = hasTables
    ? tableElements.flatMap((el) =>
        el.items && el.items.length > 0 ? el.items : invoice.items
      )
    : [];

  const combinedInvoice: Invoice = {
    ...invoice,
    items: allCombinedItems,
  };

  const combinedCalculation = hasTables
    ? calculateInvoice(combinedInvoice)
    : {
        ...calculation,
        subtotal: 0,
        grandTotal: 0,
        totalItemDiscount: 0,
        totalItemTax: 0,
        invoiceDiscount: 0,
        taxableAmount: 0,
        taxAmount: 0,
        lines: [],
      };

  const handleAddNewElement = () => {
    const align =
      selectedElementType === "table"
        ? "center"
        : selectedElementType === "subtotal"
        ? "right"
        : "left";
    addElement(selectedElementType, align);
  };

  const handleImageUpload = async (elementId: string, file: File) => {
    try {
      setIsCompressingImg(true);
      const dataUrl = await readAndCompressImage(file);
      updateElement(elementId, { imageUrl: dataUrl });
    } catch {
      alert("Failed to upload image.");
    } finally {
      setIsCompressingImg(false);
    }
  };

  const handleBgImageUpload = async (file: File) => {
    try {
      setIsCompressingImg(true);
      const dataUrl = await readAndCompressImage(file);
      setBackgroundImage(dataUrl);
    } catch {
      alert("Failed to upload background image.");
    } finally {
      setIsCompressingImg(false);
    }
  };

  const customPdfName = config.pdfFilename?.trim() || "";
  const defaultPdfName = `${(invoice.invoiceInfo.invoiceTitle || "invoice")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-") || "invoice"}-${invoice.invoiceInfo.invoiceNumber.replace(/[^a-zA-Z0-9-_]/g, "-")}.pdf`;
  const computedDownloadFilename = customPdfName
    ? `${customPdfName.replace(/\.pdf$/i, "").replace(/[^a-zA-Z0-9-_ ]/g, "").trim() || "invoice"}.pdf`
    : defaultPdfName;

  // PDF download handler
  const handleDownloadPdf = useCallback(async () => {
    // In custom template mode, collect items from custom tables if any
    const tableElements = config.elements?.filter((el) => el.type === "table") || [];
    const customItems = tableElements.flatMap((t) => t.items || []);
    const invoiceToValidate: Invoice = {
      ...invoice,
      items: customItems.length > 0 ? customItems : invoice.items,
    };

    const result = validateInvoice(invoiceToValidate);
    if (!result.valid) {
      const errorMsg = result.errors.map((e) => e.message).join("\n");
      alert(`Please check the following before downloading:\n${errorMsg}`);
      return;
    }
    setPdfError(null);
    setPdfLoading(true);

    try {
      const element = previewRef.current;
      if (!element) throw new Error("Preview not ready");

      const customName = config.pdfFilename?.trim();
      let filename: string;
      if (customName) {
        const clean = customName.replace(/\.pdf$/i, "").replace(/[^a-zA-Z0-9-_ ]/g, "").trim();
        filename = `${clean || "invoice"}.pdf`;
      } else {
        const titlePrefix = (invoice.invoiceInfo.invoiceTitle || "invoice")
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9_-]/g, "-") || "invoice";
        filename = `${titlePrefix}-${invoice.invoiceInfo.invoiceNumber.replace(/[^a-zA-Z0-9-_]/g, "-")}.pdf`;
      }

      const customDim =
        invoice.template === "custom"
          ? { width: config.width, height: config.height }
          : undefined;

      await generatePdfFromElement(element, filename, customDim);
    } catch (err) {
      console.error("PDF generation failed:", err);
      setPdfError("Failed to generate PDF. Please try again.");
    } finally {
      setPdfLoading(false);
    }
  }, [invoice, config]);

  const handlePrint = useCallback(() => {
    const element = previewRef.current;
    if (element) printElement(element);
  }, []);

  if (!hydrated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex items-center gap-3 text-slate-500">
          <svg className="h-6 w-6 animate-spin text-indigo-600" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span>Loading Template Studio...</span>
        </div>
      </div>
    );
  }

  const effectiveWidthPx =
    invoice.template === "custom" ? Math.round(config.width * 3.7795) : 794;

  return (
    <div className="mx-auto max-w-[1800px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Expiration Notification Banner */}
      <div className="mb-6 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Live Template Studio & Custom Layout Builder
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Customize dimensions, upload backgrounds, align text boxes left/center/right, and generate PDF invoices right here. Custom designs auto-save for 24 hours.
              </p>
            </div>
          </div>

          {saveStatus && (
            <div className="text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-md border border-emerald-200 shrink-0">
              ✓ {saveStatus}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions Toolbar: Starter Presets, Currency, Import/Export JSON */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Left: Starter Presets & Currency */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Starter Presets 1-Click Buttons */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-slate-700 whitespace-nowrap flex items-center gap-1">
                <span>🚀</span>
                <span>Presets:</span>
              </span>
              <button
                type="button"
                onClick={() => loadPreset(createFreelancerPreset())}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 transition-colors shadow-2xs"
                title="Load Freelance & Consulting preset"
              >
                <span>💼 Freelance</span>
              </button>
              <button
                type="button"
                onClick={() => loadPreset(createContractorPreset())}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 transition-colors shadow-2xs"
                title="Load Contractor (Labor + Materials) preset"
              >
                <span>🔨 Contractor</span>
              </button>
              <button
                type="button"
                onClick={() => loadPreset(createCorporatePreset())}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors shadow-2xs"
                title="Load Corporate Executive preset"
              >
                <span>🏢 Corporate</span>
              </button>
            </div>

            <div className="h-4 w-px bg-slate-200 hidden sm:block" />

            {/* Quick Currency Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700 whitespace-nowrap flex items-center gap-1.5">
                <span>💱</span>
                <span>Currency:</span>
              </span>
              <select
                aria-label="Select invoice currency"
                value={invoice.invoiceInfo.currency}
                onChange={(e) => updateInvoiceInfo("currency", e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors focus:border-indigo-600 focus:outline-none cursor-pointer"
              >
                {getAllCurrencies().map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.symbol}) — {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Right: Reset */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (confirm("Reset current layout to default blank state?")) {
                  resetConfig();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 hover:border-red-200 transition-colors shadow-2xs"
              title="Reset layout to default"
            >
              <span>↺ Reset</span>
            </button>
          </div>
        </div>

        {isCompressingImg && (
          <div className="mt-2 text-[11px] font-medium text-indigo-600 flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 animate-ping rounded-full bg-indigo-500" />
            Optimizing and compressing image...
          </div>
        )}
      </div>

      {/* Mobile Tab Toggle */}
      <div className="mb-4 flex rounded-xl border border-slate-200 bg-white p-1 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileView("controls")}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${
            mobileView === "controls" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-600"
          }`}
        >
          Editor &amp; Settings
        </button>
        <button
          type="button"
          onClick={() => setMobileView("preview")}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${
            mobileView === "preview" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-600"
          }`}
        >
          Live Preview ({config.width}×{config.height}mm)
        </button>
      </div>

      {/* Main Workspace Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Layout & Customization Controls */}
        <div className={`space-y-6 lg:col-span-6 ${mobileView === "preview" ? "hidden lg:block" : ""}`}>
          {/* Canvas Background Settings Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <span>🎨</span>
                  <span>Invoice Background</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Set background color or upload an image / watermark overlay
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Background Color */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 block">
                  Background Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.backgroundColor || "#ffffff"}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="h-9 w-9 rounded-lg border border-slate-300 p-0.5 cursor-pointer shrink-0"
                    title="Pick a background color"
                  />
                  <input
                    type="text"
                    value={config.backgroundColor || "#ffffff"}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono text-slate-800 uppercase focus:border-indigo-600 focus:outline-none"
                    placeholder="#ffffff"
                  />
                </div>
                {/* Quick Swatches */}
                <div className="flex items-center gap-1.5 pt-1">
                  {[
                    { label: "Pure White", color: "#ffffff" },
                    { label: "Soft Pearl", color: "#f8fafc" },
                    { label: "Warm Cream", color: "#fefce8" },
                    { label: "Slate Frost", color: "#f1f5f9" },
                    { label: "Soft Blue", color: "#eff6ff" },
                  ].map((swatch) => (
                    <button
                      key={swatch.color}
                      type="button"
                      onClick={() => setBackgroundColor(swatch.color)}
                      title={swatch.label}
                      className={`h-5 w-5 rounded-full border shadow-2xs transition-transform hover:scale-110 ${
                        (config.backgroundColor || "#ffffff").toLowerCase() === swatch.color.toLowerCase()
                          ? "ring-2 ring-indigo-600 ring-offset-1 border-indigo-600"
                          : "border-slate-300"
                      }`}
                      style={{ backgroundColor: swatch.color }}
                    />
                  ))}
                </div>
              </div>

              {/* Background Image Upload */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 block">
                  Background Image / Watermark
                </label>
                <input
                  ref={bgImageInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleBgImageUpload(file);
                  }}
                />

                {config.backgroundImage ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={config.backgroundImage}
                        alt="Background preview"
                        className="h-9 w-14 object-cover rounded border border-slate-200 bg-white"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-800 truncate">Background Active</p>
                        <p className="text-[10px] text-slate-500">Rendered in live preview</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => bgImageInputRef.current?.click()}
                        className="text-xs text-indigo-600 hover:text-indigo-800 font-medium hover:underline"
                      >
                        Change Image
                      </button>
                      <span className="text-slate-300">•</span>
                      <button
                        type="button"
                        onClick={() => setBackgroundImage(null)}
                        className="text-xs text-red-600 hover:text-red-800 font-medium hover:underline"
                      >
                        Remove Image
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <button
                      type="button"
                      onClick={() => bgImageInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-colors shadow-2xs w-full justify-center"
                    >
                      <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>Upload Background Image</span>
                    </button>
                    <p className="text-[10px] text-slate-400 mt-1">
                      Supports PNG, JPG, or SVG watermark overlay
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* PDF Download Name & Export Settings Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <span>📄</span>
                  <span>PDF Export Settings</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Set custom download file name for your exported invoice
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 block">
                Download PDF Name
              </label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={config.pdfFilename || ""}
                  onChange={(e) => setPdfFilename(e.target.value)}
                  placeholder={`Default: ${defaultPdfName.replace(/\.pdf$/i, "")}`}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-indigo-600 focus:outline-none pr-12"
                />
                <span className="pointer-events-none absolute right-3 text-xs font-semibold text-slate-400">
                  .pdf
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span>
                  Will save as:{" "}
                  <span className="font-mono font-semibold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
                    {computedDownloadFilename}
                  </span>
                </span>
                {config.pdfFilename && (
                  <button
                    type="button"
                    onClick={() => setPdfFilename("")}
                    className="text-xs text-slate-400 hover:text-red-500 transition-colors font-medium"
                    title="Reset to default naming pattern"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Global Tax & Discount Settings Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <span>💰</span>
                  <span>Tax &amp; Totals (Global)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Invoice-level tax rate and discount percentage applied to all tables (same as home)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Global Tax Rate */}
              <div className={`rounded-xl border p-3.5 transition-colors ${invoice.fieldVisibility.invoiceTax ? "border-indigo-200 bg-indigo-50/20" : "border-slate-200 bg-slate-50/50 opacity-70"}`}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Tax Rate (%)</span>
                  <Toggle
                    checked={invoice.fieldVisibility.invoiceTax}
                    onChange={() => toggleFieldVisibility("invoiceTax")}
                  />
                </div>
                {invoice.fieldVisibility.invoiceTax ? (
                  <div className="space-y-1">
                    <div className="relative flex items-center">
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        value={invoice.totals.taxRate === 0 ? "" : invoice.totals.taxRate}
                        onChange={(e) => updateTotals("taxRate", parseNumber(e.target.value))}
                        placeholder="0"
                        className="text-xs py-1.5 pr-8 bg-white"
                      />
                      <span className="pointer-events-none absolute right-2.5 text-xs text-slate-400 font-semibold">%</span>
                    </div>
                    <p className="text-[10px] text-slate-500">Applied on subtotal after discounts</p>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400">Tax rate is disabled</p>
                )}
              </div>

              {/* Global Invoice Discount */}
              <div className={`rounded-xl border p-3.5 transition-colors ${invoice.fieldVisibility.invoiceDiscount ? "border-indigo-200 bg-indigo-50/20" : "border-slate-200 bg-slate-50/50 opacity-70"}`}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Invoice Discount (%)</span>
                  <Toggle
                    checked={invoice.fieldVisibility.invoiceDiscount}
                    onChange={() => toggleFieldVisibility("invoiceDiscount")}
                  />
                </div>
                {invoice.fieldVisibility.invoiceDiscount ? (
                  <div className="space-y-1">
                    <div className="relative flex items-center">
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        value={invoice.totals.invoiceDiscount === 0 ? "" : invoice.totals.invoiceDiscount}
                        onChange={(e) => updateTotals("invoiceDiscount", parseNumber(e.target.value))}
                        placeholder="0"
                        className="text-xs py-1.5 pr-8 bg-white"
                      />
                      <span className="pointer-events-none absolute right-2.5 text-xs text-slate-400 font-semibold">%</span>
                    </div>
                    <p className="text-[10px] text-slate-500">Discount % applied on subtotal</p>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400">Invoice discount is disabled</p>
                )}
              </div>
            </div>

            {/* Combined Totals Summary Box */}
            <div className="rounded-xl bg-indigo-50/70 p-3.5 text-xs space-y-2 border border-indigo-100">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal (All Tables)</span>
                <span className="tabular-nums font-semibold">{formatCurrency(combinedCalculation.subtotal, invoice.invoiceInfo.currency)}</span>
              </div>
              {invoice.fieldVisibility.itemDiscount && combinedCalculation.totalItemDiscount > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Item Discounts</span>
                  <span className="tabular-nums font-semibold text-emerald-700">−{formatCurrency(combinedCalculation.totalItemDiscount, invoice.invoiceInfo.currency)}</span>
                </div>
              )}
              {invoice.fieldVisibility.invoiceDiscount && combinedCalculation.invoiceDiscount > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Invoice Discount ({invoice.totals.invoiceDiscount}%)</span>
                  <span className="tabular-nums font-semibold text-emerald-700">−{formatCurrency(combinedCalculation.invoiceDiscount, invoice.invoiceInfo.currency)}</span>
                </div>
              )}
              {invoice.fieldVisibility.invoiceTax && combinedCalculation.taxAmount > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Tax ({invoice.totals.taxRate}%)</span>
                  <span className="tabular-nums font-semibold text-slate-700">+{formatCurrency(combinedCalculation.taxAmount, invoice.invoiceInfo.currency)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-indigo-200 pt-2 text-sm font-bold text-indigo-950">
                <span>Grand Total</span>
                <span className="tabular-nums">{formatCurrency(combinedCalculation.grandTotal, invoice.invoiceInfo.currency)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-6">
              {/* Header with Dropdown Selector and Plus Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Template Elements
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Select an element, click &ldquo;+&rdquo; to spawn into invoice, then set direction (Left, Mid, Right)
                  </p>
                </div>

                {/* Only Dropdown and Plus Icon */}
                <div className="flex items-center gap-2 shrink-0">
                  <div className="relative">
                    <select
                      value={selectedElementType}
                      onChange={(e) => setSelectedElementType(e.target.value as TemplateElementType)}
                      className="w-full appearance-none rounded-xl border border-slate-300 bg-white py-2 pl-3 pr-8 text-xs font-semibold text-slate-800 shadow-2xs hover:border-slate-400 focus:border-indigo-600 focus:outline-none"
                    >
                      <option value="textbox">📝 Textbox</option>
                      <option value="image">🖼️ Image</option>
                      <option value="table">📊 Table</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-500">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddNewElement}
                    title="Add selected element to invoice"
                    className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition-all shadow-xs"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* List of Spawned Elements */}
              {!config.elements || config.elements.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center bg-slate-50/50 space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">No elements added yet</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Choose an element above and click <strong>+</strong> to start composing your layout.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {config.elements.map((element, index) => (
                    <div
                      key={element.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3.5 transition-all hover:border-slate-300"
                    >
                      {/* Card Top: Index, Type Badge, Reorder, Delete */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-600">
                            {index + 1}
                          </span>
                          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                            {element.type === "textbox" && <span>📝 Text Box</span>}
                            {element.type === "image" && <span>🖼️ Image</span>}
                            {element.type === "table" && (
                              <span>
                                📊 Table
                                {config.elements.filter((el) => el.type === "table").length > 1
                                  ? ` #${config.elements.filter((el) => el.type === "table").findIndex((el) => el.id === element.id) + 1}`
                                  : ""}
                                {element.tableTitle ? ` (${element.tableTitle})` : ""}
                              </span>
                            )}
                            {element.type === "subtotal" && <span>💰 Subtotal &amp; Totals</span>}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => moveElement(element.id, "up")}
                            className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed rounded hover:bg-slate-200 transition-colors"
                            title="Move Up (1 position)"
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            disabled={index === config.elements.length - 1}
                            onClick={() => moveElement(element.id, "down")}
                            className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed rounded hover:bg-slate-200 transition-colors"
                            title="Move Down (1 position)"
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            onClick={() => duplicateElement(element.id)}
                            className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                            title="Duplicate Element"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          </button>
                          {element.type !== "subtotal" && (
                            <button
                              type="button"
                              onClick={() => removeElement(element.id)}
                              className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded ml-1 transition-colors"
                              title="Delete Element"
                            >
                              ✕
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Direction & Position: Hide Left/Mid/Right Direction for full-width Table */}
                      {(() => {
                        const isTop = index === 0 && config.elements.length > 1;
                        const isBottom =
                          index === config.elements.length - 1 && config.elements.length > 1;
                        const isOnlyOne = config.elements.length <= 1;

                        const positionButtons = (
                          <>
                            <button
                              type="button"
                              disabled={isOnlyOne}
                              onClick={() => moveToPosition(element.id, "top")}
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold border transition-all ${
                                isOnlyOne
                                  ? "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed opacity-60"
                                  : isTop
                                  ? "border-indigo-600 bg-indigo-600 text-white shadow-xs"
                                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:border-slate-300 shadow-2xs cursor-pointer"
                              }`}
                              title={isTop ? "Currently positioned at Top" : "Move to Top of invoice"}
                            >
                              ⬆ Top
                            </button>
                            <button
                              type="button"
                              disabled={isOnlyOne}
                              onClick={() => moveToPosition(element.id, "bottom")}
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold border transition-all ${
                                isOnlyOne
                                  ? "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed opacity-60"
                                  : isBottom
                                  ? "border-indigo-600 bg-indigo-600 text-white shadow-xs"
                                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:border-slate-300 shadow-2xs cursor-pointer"
                              }`}
                              title={isBottom ? "Currently positioned at Bottom" : "Move to Bottom of invoice"}
                            >
                              ⬇ Bottom
                            </button>
                          </>
                        );

                        if (element.type === "table") {
                          return (
                            <div className="flex items-center justify-between pb-1">
                              <span className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
                                Position
                              </span>
                              <div className="flex items-center gap-1">
                                {positionButtons}
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
                                Direction
                              </label>
                              <div className="flex items-center gap-1">
                                <span className="text-[10px] text-slate-400 uppercase font-semibold mr-0.5">Position:</span>
                                {positionButtons}
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                              {(["left", "center", "right"] as TextAlignment[]).map((dir) => (
                                <button
                                  key={dir}
                                  type="button"
                                  onClick={() => updateElement(element.id, { alignment: dir })}
                                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all ${
                                    element.alignment === dir
                                      ? "border-indigo-600 bg-indigo-600 text-white shadow-xs"
                                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                                  }`}
                                >
                                  {dir === "left" && (
                                    <>
                                      <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h10M4 18h14" />
                                      </svg>
                                      <span>Left</span>
                                    </>
                                  )}
                                  {dir === "center" && (
                                    <>
                                      <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M7 12h10M5 18h14" />
                                      </svg>
                                      <span>Mid</span>
                                    </>
                                  )}
                                  {dir === "right" && (
                                    <>
                                      <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M10 12h10M6 18h14" />
                                      </svg>
                                      <span>Right</span>
                                    </>
                                  )}
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })()}

                      {/* Element Type Controls */}
                      {element.type === "textbox" && (
                        <div className="space-y-3 pt-1 border-t border-slate-200/60">
                          <div>
                            <label className="text-[11px] font-medium text-slate-500 block mb-1">
                              Text Content
                            </label>
                            <input
                              type="text"
                              value={element.content || ""}
                              onChange={(e) => updateElement(element.id, { content: e.target.value })}
                              placeholder="e.g. INVOICE, Company Name, Payment Terms..."
                              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-indigo-600 focus:outline-none"
                            />
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <div>
                              <label className="text-[11px] font-medium text-slate-500 block mb-1">
                                Font Size
                              </label>
                              <input
                                type="number"
                                min={10}
                                max={64}
                                value={element.fontSize || 16}
                                onChange={(e) => updateElement(element.id, { fontSize: Number(e.target.value) || 16 })}
                                className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800"
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-medium text-slate-500 block mb-1">
                                Weight
                              </label>
                              <select
                                value={element.fontWeight || "normal"}
                                onChange={(e) =>
                                  updateElement(element.id, {
                                    fontWeight: e.target.value as "normal" | "medium" | "bold",
                                  })
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800"
                              >
                                <option value="normal">Normal</option>
                                <option value="medium">Medium</option>
                                <option value="bold">Bold</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-[11px] font-medium text-slate-500 block mb-1">
                                Color
                              </label>
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="color"
                                  value={element.color || "#0f172a"}
                                  onChange={(e) => updateElement(element.id, { color: e.target.value })}
                                  className="h-7 w-7 rounded border border-slate-200 cursor-pointer p-0.5"
                                />
                                <span className="text-[10px] font-mono text-slate-600 truncate">
                                  {element.color || "#0f172a"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {element.type === "image" && (
                        <div className="space-y-3 pt-1 border-t border-slate-200/60">
                          <div className="flex items-center gap-2">
                            <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-xs">
                              <svg className="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l4-4m0 0l4 4m-4-4v12" />
                              </svg>
                              <span>{element.imageUrl ? "Change Image" : "Upload Image"}</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) handleImageUpload(element.id, file);
                                }}
                              />
                            </label>

                            {element.imageUrl && (
                              <button
                                type="button"
                                onClick={() => updateElement(element.id, { imageUrl: null })}
                                className="text-xs text-red-600 hover:text-red-800 underline font-medium"
                              >
                                Remove Image
                              </button>
                            )}
                          </div>

                          {element.imageUrl ? (
                            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-2">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={element.imageUrl}
                                alt="Uploaded element"
                                className="h-10 w-16 object-contain rounded border border-slate-100 bg-white"
                              />
                              <span className="text-xs font-medium text-slate-700">Image Active in Preview</span>
                            </div>
                          ) : (
                            <p className="text-xs text-slate-400 bg-white p-2 rounded-lg border border-dashed border-slate-200">
                              No file chosen yet — placeholder is visible in the live preview.
                            </p>
                          )}
                        </div>
                      )}

                      {element.type === "table" && (() => {
                        const tableItems =
                          element.items && element.items.length > 0
                            ? element.items
                            : [createEmptyItem()];
                        const tableLabels =
                          element.tableLabels || invoice.tableLabels || createDefaultTableLabels();
                        const tableVis = {
                          ...invoice.fieldVisibility,
                          ...(element.fieldVisibility || {}),
                        };
                        const tableInvoice: Invoice = {
                          ...invoice,
                          items: tableItems,
                          tableLabels,
                          fieldVisibility: tableVis,
                        };
                        const tableCalculation = calculateInvoice(tableInvoice);

                        const onUpdateTableItem = (
                          itemId: string,
                          field: keyof InvoiceItem,
                          val: string | number
                        ) => {
                          const updated = tableItems.map((it) =>
                            it.id === itemId ? { ...it, [field]: val } : it
                          );
                          updateElement(element.id, { items: updated });
                        };

                        const onAddTableItem = () => {
                          const updated = [...tableItems, createEmptyItem()];
                          updateElement(element.id, { items: updated });
                        };

                        const onRemoveTableItem = (itemId: string) => {
                          if (tableItems.length <= 1) return;
                          const updated = tableItems.filter((it) => it.id !== itemId);
                          updateElement(element.id, { items: updated });
                        };

                        const onDuplicateTableItem = (itemId: string) => {
                          const src = tableItems.find((it) => it.id === itemId);
                          if (!src) return;
                          const copy = { ...src, id: generateId() };
                          const idx = tableItems.findIndex((it) => it.id === itemId);
                          const updated = [...tableItems];
                          updated.splice(idx + 1, 0, copy);
                          updateElement(element.id, { items: updated });
                        };

                        const onToggleTableCol = (field: keyof FieldVisibility) => {
                          if (field === "itemTax" || field === "itemDiscount") {
                            const cur = element.fieldVisibility || { itemTax: false, itemDiscount: false };
                            updateElement(element.id, {
                              fieldVisibility: {
                                ...cur,
                                [field]: !cur[field],
                              },
                            });
                          }
                        };

                        const onUpdateTableLabel = (field: keyof TableLabels, val: string) => {
                          const cur = element.tableLabels || tableLabels;
                          updateElement(element.id, {
                            tableLabels: {
                              ...cur,
                              [field]: val,
                            },
                          });
                        };

                        const onSetTableLabels = (newLabels: TableLabels) => {
                          updateElement(element.id, { tableLabels: newLabels });
                        };

                        return (
                          <div className="pt-2 border-t border-slate-200/60 space-y-3">
                            <div className="flex items-center gap-2 bg-white p-2.5 rounded-lg border border-slate-200">
                              <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide shrink-0">
                                Table Heading:
                              </label>
                              <input
                                type="text"
                                value={element.tableTitle || ""}
                                onChange={(e) => updateElement(element.id, { tableTitle: e.target.value })}
                                placeholder="Optional title e.g. Services, Products, Phase 1..."
                                className="flex-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-800 focus:border-indigo-600 focus:outline-none"
                              />
                            </div>

                            <ItemsForm
                              invoice={tableInvoice}
                              calculation={tableCalculation}
                              errors={[]}
                              onUpdateItem={onUpdateTableItem}
                              onAddItem={onAddTableItem}
                              onRemoveItem={onRemoveTableItem}
                              onDuplicateItem={onDuplicateTableItem}
                              onToggle={onToggleTableCol}
                              onUpdateTableLabel={onUpdateTableLabel}
                              onSetTableLabels={onSetTableLabels}
                            />
                          </div>
                        );
                      })()}

                      {element.type === "subtotal" && (
                        <div className="pt-2 border-t border-slate-200/60 space-y-3">
                          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
                            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                              <div>
                                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                                  <span>💰</span>
                                  <span>Global Tax &amp; Discount</span>
                                </h4>
                                <p className="text-[11px] text-slate-500">
                                  Change tax rate and invoice discount applied across all tables
                                </p>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {/* Global Tax Rate */}
                              <div className={`rounded-lg border p-3 transition-colors ${invoice.fieldVisibility.invoiceTax ? "border-indigo-200 bg-indigo-50/20" : "border-slate-200 bg-slate-50/50 opacity-70"}`}>
                                <div className="mb-1.5 flex items-center justify-between">
                                  <span className="text-xs font-bold text-slate-800">Global Tax Rate (%)</span>
                                  <Toggle
                                    checked={invoice.fieldVisibility.invoiceTax}
                                    onChange={() => toggleFieldVisibility("invoiceTax")}
                                  />
                                </div>
                                {invoice.fieldVisibility.invoiceTax ? (
                                  <div className="space-y-1">
                                    <div className="relative flex items-center">
                                      <Input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={invoice.totals.taxRate === 0 ? "" : invoice.totals.taxRate}
                                        onChange={(e) => updateTotals("taxRate", parseNumber(e.target.value))}
                                        placeholder="0"
                                        className="text-xs py-1.5 pr-8 bg-white"
                                      />
                                      <span className="pointer-events-none absolute right-2.5 text-xs text-slate-400 font-semibold">%</span>
                                    </div>
                                    <p className="text-[10px] text-slate-500">Applied on subtotal after discounts</p>
                                  </div>
                                ) : (
                                  <p className="text-[11px] text-slate-400">Tax is disabled (toggle on to edit)</p>
                                )}
                              </div>

                              {/* Global Invoice Discount */}
                              <div className={`rounded-xl border p-3 transition-colors ${invoice.fieldVisibility.invoiceDiscount ? "border-indigo-200 bg-indigo-50/20" : "border-slate-200 bg-slate-50/50 opacity-70"}`}>
                                <div className="mb-1.5 flex items-center justify-between">
                                  <span className="text-xs font-bold text-slate-800">Global Invoice Discount (%)</span>
                                  <Toggle
                                    checked={invoice.fieldVisibility.invoiceDiscount}
                                    onChange={() => toggleFieldVisibility("invoiceDiscount")}
                                  />
                                </div>
                                {invoice.fieldVisibility.invoiceDiscount ? (
                                  <div className="space-y-1">
                                    <div className="relative flex items-center">
                                      <Input
                                        type="number"
                                        min="0"
                                        max="100"
                                        step="0.01"
                                        value={invoice.totals.invoiceDiscount === 0 ? "" : invoice.totals.invoiceDiscount}
                                        onChange={(e) => updateTotals("invoiceDiscount", parseNumber(e.target.value))}
                                        placeholder="0"
                                        className="text-xs py-1.5 pr-8 bg-white"
                                      />
                                      <span className="pointer-events-none absolute right-2.5 text-xs text-slate-400 font-semibold">%</span>
                                    </div>
                                    <p className="text-[10px] text-slate-500">Discount % applied on subtotal</p>
                                  </div>
                                ) : (
                                  <p className="text-[11px] text-slate-400">Discount is disabled (toggle on to edit)</p>
                                )}
                              </div>
                            </div>

                            {/* Live Breakdown Box */}
                            <div className="rounded-lg bg-indigo-50/70 p-3 text-xs space-y-1.5 border border-indigo-100">
                              <div className="flex justify-between text-slate-600">
                                <span>Subtotal (Combined)</span>
                                <span className="tabular-nums font-semibold">{formatCurrency(combinedCalculation.subtotal, invoice.invoiceInfo.currency)}</span>
                              </div>
                              {invoice.fieldVisibility.itemDiscount && combinedCalculation.totalItemDiscount > 0 && (
                                <div className="flex justify-between text-slate-600">
                                  <span>Item Discounts</span>
                                  <span className="tabular-nums font-semibold text-emerald-700">−{formatCurrency(combinedCalculation.totalItemDiscount, invoice.invoiceInfo.currency)}</span>
                                </div>
                              )}
                              {invoice.fieldVisibility.invoiceDiscount && combinedCalculation.invoiceDiscount > 0 && (
                                <div className="flex justify-between text-slate-600">
                                  <span>Invoice Discount ({invoice.totals.invoiceDiscount}%)</span>
                                  <span className="tabular-nums font-semibold text-emerald-700">−{formatCurrency(combinedCalculation.invoiceDiscount, invoice.invoiceInfo.currency)}</span>
                                </div>
                              )}
                              {invoice.fieldVisibility.invoiceTax && combinedCalculation.taxAmount > 0 && (
                                <div className="flex justify-between text-slate-600">
                                  <span>Tax ({invoice.totals.taxRate}%)</span>
                                  <span className="tabular-nums font-semibold text-slate-700">+{formatCurrency(combinedCalculation.taxAmount, invoice.invoiceInfo.currency)}</span>
                                </div>
                              )}
                              <div className="flex justify-between border-t border-indigo-200 pt-1.5 text-sm font-bold text-indigo-950">
                                <span>Grand Total</span>
                                <span className="tabular-nums">{formatCurrency(combinedCalculation.grandTotal, invoice.invoiceInfo.currency)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Button
                  variant="ghost"
                  className="text-xs"
                  onClick={() => {
                    resetConfig();
                    resetInvoice();
                  }}
                >
                  Reset Template to Defaults
                </Button>
              </div>
            </div>
        </div>

        {/* Right Column: Sticky Live Preview & Direct Actions */}
        <div
          className={`space-y-4 lg:col-span-6 lg:sticky lg:top-6 lg:self-start ${
            mobileView === "controls" ? "hidden lg:block" : ""
          }`}
        >
          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div>
              <span className="text-xs font-bold text-slate-900 block">
                {invoice.template.toUpperCase()} PREVIEW
              </span>
              <span className="text-[11px] text-slate-500 block">
                {invoice.template === "custom"
                  ? `${config.width}×${config.height} mm (Custom)`
                  : "A4 Standard (210×297 mm)"}
              </span>
              <span className="text-[10px] text-indigo-600 font-mono font-medium block truncate max-w-[220px]" title={`Download file: ${computedDownloadFilename}`}>
                📁 {computedDownloadFilename}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                className="text-xs py-2"
                onClick={handlePrint}
              >
                Print
              </Button>
              <Button
                loading={pdfLoading}
                onClick={handleDownloadPdf}
                className="text-xs py-2 shadow-xs"
              >
                Download PDF
              </Button>
            </div>
          </div>

          {pdfError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              {pdfError}
            </div>
          )}

          {/* Live Preview Container */}
          <div
            ref={previewContainerRef}
            className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100/70 p-4 shadow-sm"
          >
            <div
              className="mx-auto"
              style={{
                width:
                  previewScale < 1
                    ? `${effectiveWidthPx * previewScale}px`
                    : `${effectiveWidthPx}px`,
                height: `${previewHeight * previewScale}px`,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: `${effectiveWidthPx}px`,
                  transform: previewScale < 1 ? `scale(${previewScale})` : "none",
                  transformOrigin: "top left",
                  position: "absolute",
                  top: 0,
                  left: 0,
                }}
              >
                <InvoicePreview
                  invoice={combinedInvoice}
                  calculation={combinedCalculation}
                  previewRef={previewRef}
                />
              </div>
            </div>
          </div>

          {/* Quick link to main generator */}
          <div className="text-center text-xs text-slate-500 pt-2">
            Want to use the classic form?{" "}
            <Link href="/" className="font-semibold text-indigo-600 hover:text-indigo-800 underline">
              Return to Standard Invoice Generator
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
