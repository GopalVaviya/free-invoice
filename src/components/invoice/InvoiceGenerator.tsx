"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

import { AdditionalForm } from "@/components/invoice/forms/AdditionalForm";
import { BusinessForm } from "@/components/invoice/forms/BusinessForm";
import { CustomerForm } from "@/components/invoice/forms/CustomerForm";
import { InvoiceDetailsForm } from "@/components/invoice/forms/InvoiceDetailsForm";
import { ItemsForm } from "@/components/invoice/forms/ItemsForm";
import { TotalsForm } from "@/components/invoice/forms/TotalsForm";
import { InvoicePreview } from "@/components/invoice/InvoicePreview";
import { TemplateSelector } from "@/components/invoice/TemplateSelector";
import { useInvoiceState } from "@/hooks/useInvoiceState";
import { generatePdfFromElement, printElement } from "@/lib/invoice/pdf";
import { validateInvoice } from "@/lib/invoice/validation";

type MobileTab = "form" | "preview";

export function InvoiceGenerator() {
  const {
    invoice,
    calculation,
    hydrated,
    updateBusiness,
    updateCustomer,
    updateInvoiceInfo,
    updateTotals,
    updateAdditional,
    setTemplate,
    toggleFieldVisibility,
    updateTableLabel,
    setTableLabels,
    updateItem,
    addItem,
    removeItem,
    duplicateItem,
    resetInvoice,
    clearStoredData,
  } = useInvoiceState();

  const previewRef = useRef<HTMLDivElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(1);
  const [previewHeight, setPreviewHeight] = useState(1123);
  const [mobileTab, setMobileTab] = useState<MobileTab>("form");
  const [validationErrors, setValidationErrors] = useState<
    ReturnType<typeof validateInvoice>["errors"]
  >([]);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    const container = previewContainerRef.current;
    if (!container) return;

    const baseWidth =
      invoice.template === "custom" && invoice.customConfig
        ? Math.round(invoice.customConfig.width * 3.7795)
        : 794;

    const updateScale = () => {
      const containerWidth = container.clientWidth;
      if (!containerWidth) return;
      const scale = Math.min(1, containerWidth / baseWidth);
      setPreviewScale(scale);

      if (previewRef.current) {
        setPreviewHeight(previewRef.current.offsetHeight || 1123);
      }
    };

    updateScale();

    const observer = new ResizeObserver(() => {
      updateScale();
    });

    observer.observe(container);
    if (previewRef.current) {
      observer.observe(previewRef.current);
    }

    return () => observer.disconnect();
  }, [invoice, mobileTab]);

  const handleDownloadPdf = useCallback(async () => {
    const result = validateInvoice(invoice);
    if (!result.valid) {
      setValidationErrors(result.errors);
      setMobileTab("form");
      return;
    }
    setValidationErrors([]);
    setPdfError(null);
    setPdfLoading(true);

    // On mobile, if the user is on the "form" tab, the preview is hidden (display: none).
    // html2canvas requires the element to be visible to calculate layout and render.
    const isHiddenOnMobile = previewRef.current ? previewRef.current.offsetHeight === 0 : false;

    try {
      if (isHiddenOnMobile) {
        setMobileTab("preview");
        // Give React and browser time to render the preview in the DOM
        await new Promise((resolve) => setTimeout(resolve, 200));
      }

      const element = previewRef.current;
      if (!element) throw new Error("Preview not ready");

      const customName =
        invoice.template === "custom" && invoice.customConfig?.pdfFilename?.trim();
      let filename: string;
      if (customName) {
        const clean = customName.replace(/\.pdf$/i, "").replace(/[^a-zA-Z0-9-_ ]/g, "").trim();
        filename = `${clean || "invoice"}.pdf`;
      } else {
        const titlePrefix = (invoice.invoiceInfo.invoiceTitle || "invoice").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "-") || "invoice";
        filename = `${titlePrefix}-${invoice.invoiceInfo.invoiceNumber.replace(/[^a-zA-Z0-9-_]/g, "-")}.pdf`;
      }
      const customDim =
        invoice.template === "custom" && invoice.customConfig
          ? { width: invoice.customConfig.width, height: invoice.customConfig.height }
          : undefined;
      await generatePdfFromElement(element, filename, customDim);
    } catch (err) {
      console.error("PDF generation failed:", err);
      setPdfError("We couldn't generate your invoice. Please try again.");
    } finally {
      if (isHiddenOnMobile) {
        setMobileTab("form");
      }
      setPdfLoading(false);
    }
  }, [invoice]);

  const handlePrint = useCallback(() => {
    const result = validateInvoice(invoice);
    if (!result.valid) {
      setValidationErrors(result.errors);
      setMobileTab("form");
      return;
    }
    setValidationErrors([]);
    const element = previewRef.current;
    if (element) printElement(element);
  }, [invoice]);

  const handleReset = useCallback(() => {
    resetInvoice();
    setValidationErrors([]);
    setShowResetConfirm(false);
  }, [resetInvoice]);

  if (!hydrated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <svg
            className="h-8 w-8 animate-spin text-indigo-600"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <span className="text-sm">Loading your invoice...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1800px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Mobile tab switcher */}
      <div className="mb-4 flex rounded-xl border border-slate-200 bg-white p-1 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab("form")}
          className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-colors ${
            mobileTab === "form"
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-slate-600"
          }`}
        >
          Edit Invoice
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("preview")}
          className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-colors ${
            mobileTab === "preview"
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-slate-600"
          }`}
        >
          Preview
        </button>
      </div>

      {/* Validation errors banner */}
      {validationErrors.length > 0 && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3"
        >
          <p className="text-sm font-medium text-red-800">
            Please fix the following before downloading:
          </p>
          <ul className="mt-1 list-inside list-disc text-sm text-red-700">
            {validationErrors.slice(0, 5).map((error) => (
              <li key={error.field}>{error.message}</li>
            ))}
            {validationErrors.length > 5 && (
              <li>...and {validationErrors.length - 5} more</li>
            )}
          </ul>
        </div>
      )}

      {pdfError && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {pdfError}
        </div>
      )}

      {/* Main layout: Form + Preview */}
      <div className="flex gap-4">
        {/* Form + Preview */}
        <div className="min-w-0 flex-1">
          <div className="grid gap-3 lg:grid-cols-2 lg:gap-4">
            {/* Form column */}
            <div
              className={`space-y-4 ${mobileTab === "preview" ? "hidden lg:block" : ""}`}
            >
              <TemplateSelector
                selected={invoice.template}
                onSelect={setTemplate}
              />

              <InvoiceDetailsForm
                invoice={invoice}
                errors={validationErrors}
                onUpdate={updateInvoiceInfo}
                onToggle={toggleFieldVisibility}
              />
              <BusinessForm
                invoice={invoice}
                errors={validationErrors}
                onUpdate={updateBusiness}
                onToggle={toggleFieldVisibility}
              />
              <CustomerForm
                invoice={invoice}
                errors={validationErrors}
                onUpdate={updateCustomer}
                onToggle={toggleFieldVisibility}
              />
              <ItemsForm
                invoice={invoice}
                calculation={calculation}
                errors={validationErrors}
                onUpdateItem={updateItem}
                onAddItem={addItem}
                onRemoveItem={removeItem}
                onDuplicateItem={duplicateItem}
                onToggle={toggleFieldVisibility}
                onUpdateTableLabel={updateTableLabel}
                onSetTableLabels={setTableLabels}
              />
              <TotalsForm
                invoice={invoice}
                calculation={calculation}
                errors={validationErrors}
                onUpdate={updateTotals}
                onToggle={toggleFieldVisibility}
              />
              <AdditionalForm
                invoice={invoice}
                onUpdate={updateAdditional}
                onToggle={toggleFieldVisibility}
              />

              {/* Actions */}
              <div className="sticky bottom-4 z-10 rounded-xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur-sm">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button
                    className="flex-1 sm:flex-none"
                    loading={pdfLoading}
                    onClick={handleDownloadPdf}
                  >
                    Download PDF
                  </Button>
                  <Button
                    variant="secondary"
                    className="flex-1 sm:flex-none"
                    onClick={handlePrint}
                  >
                    Print Invoice
                  </Button>
                  <Button
                    variant="ghost"
                    className="flex-1 sm:flex-none"
                    onClick={() => setShowResetConfirm(true)}
                  >
                    Reset
                  </Button>
                </div>
                <p className="mt-2 text-center text-xs text-slate-400 sm:text-left">
                  Auto-saved locally · No account required
                </p>
              </div>
            </div>

            {/* Preview column */}
            <div
              className={`lg:sticky lg:top-6 lg:self-start ${mobileTab === "form" ? "hidden lg:block" : ""}`}
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">
                  Live Preview
                </h2>
                <div className="flex items-center gap-2">
                  {previewScale < 1 && (
                    <span className="text-xs text-slate-400">
                      {Math.round(previewScale * 100)}%
                    </span>
                  )}
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                    A4
                  </span>
                </div>
              </div>
              <div
                ref={previewContainerRef}
                className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div
                  className="mx-auto"
                  style={{
                    width:
                      previewScale < 1
                        ? `${
                            (invoice.template === "custom" && invoice.customConfig
                              ? Math.round(invoice.customConfig.width * 3.7795)
                              : 794) * previewScale
                          }px`
                        : `${
                            invoice.template === "custom" && invoice.customConfig
                              ? Math.round(invoice.customConfig.width * 3.7795)
                              : 794
                          }px`,
                    height: `${previewHeight * previewScale}px`,
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      width: `${
                        invoice.template === "custom" && invoice.customConfig
                          ? Math.round(invoice.customConfig.width * 3.7795)
                          : 794
                      }px`,
                      transform: previewScale < 1 ? `scale(${previewScale})` : "none",
                      transformOrigin: "top left",
                      position: "absolute",
                      top: 0,
                      left: 0,
                    }}
                  >
                    <InvoicePreview
                      invoice={invoice}
                      calculation={calculation}
                      previewRef={previewRef}
                    />
                  </div>
                </div>
              </div>

              {/* Mobile download button */}
              <div className="mt-4 lg:hidden">
                <Button
                  className="w-full"
                  loading={pdfLoading}
                  onClick={handleDownloadPdf}
                >
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reset confirmation modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            role="dialog"
            aria-labelledby="reset-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <h3 id="reset-title" className="text-lg font-semibold text-slate-900">
              Clear invoice?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              This will reset all fields and remove locally saved data. This
              cannot be undone.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="secondary" onClick={() => setShowResetConfirm(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  clearStoredData();
                  handleReset();
                }}
              >
                Clear Invoice Data
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
