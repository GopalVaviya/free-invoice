import {
  ItemsTable,
  TotalsBlock,
  type TemplateProps,
} from "../InvoicePreview";
import { calculateInvoice } from "@/lib/invoice/calculations";
import { createDefaultCustomTemplate } from "@/lib/invoice/defaults";
import type { CustomTemplateConfig, Invoice, InvoiceItem, TextAlignment } from "@/lib/invoice/types";

export function CustomTemplate(props: TemplateProps) {
  const { invoice, calculation, formatCurrency } = props;
  const config: CustomTemplateConfig = invoice.customConfig || createDefaultCustomTemplate();

  // Collect all table elements to support multi-table combined calculations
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

  // Helper to replace variable placeholders if user inputs them
  const formatTextContent = (text: string) => {
    return text
      .replace(/\{businessName\}/gi, invoice.business.name || "")
      .replace(/\{customerName\}/gi, invoice.customer.name || "")
      .replace(/\{invoiceNumber\}/gi, invoice.invoiceInfo.invoiceNumber || "")
      .replace(/\{invoiceDate\}/gi, invoice.invoiceInfo.invoiceDate || "")
      .replace(/\{dueDate\}/gi, invoice.invoiceInfo.dueDate || "")
      .replace(
        /\{total\}/gi,
        formatCurrency(calculation.grandTotal, invoice.invoiceInfo.currency)
      );
  };

  const getAlignmentStyle = (align: TextAlignment): React.CSSProperties => {
    switch (align) {
      case "center":
        return {
          textAlign: "center",
          display: "flex",
          justifyContent: "center",
          width: "100%",
          breakInside: "avoid",
          pageBreakInside: "avoid",
        };
      case "right":
        return {
          textAlign: "right",
          display: "flex",
          justifyContent: "flex-end",
          width: "100%",
          breakInside: "avoid",
          pageBreakInside: "avoid",
        };
      case "left":
      default:
        return {
          textAlign: "left",
          display: "flex",
          justifyContent: "flex-start",
          width: "100%",
          breakInside: "avoid",
          pageBreakInside: "avoid",
        };
    }
  };

  return (
    <div
      className="p-8 sm:p-10 relative overflow-hidden"
      style={{
        backgroundColor: config.backgroundColor || "#ffffff",
        color: config.textColor || "#0f172a",
        backgroundImage: config.backgroundImage ? `url(${config.backgroundImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: `${config.height ? Math.round(config.height * 3.7795) : 1123}px`,
        width: "100%",
      }}
    >
      {/* Background tint overlay if background image is present for readability */}
      {config.backgroundImage && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.75)",
            zIndex: 0,
          }}
        />
      )}

      <div className="relative z-10 space-y-6">
        {/* Dynamic Template Elements (Text Box, Image, Table) */}
        {config.elements && config.elements.length > 0 &&
          config.elements.map((element) => {
            if (element.type === "textbox") {
              return (
                <div key={element.id} style={getAlignmentStyle(element.alignment)}>
                  <div
                    style={{
                      fontSize: `${element.fontSize || 16}px`,
                      fontWeight:
                        element.fontWeight === "bold"
                          ? 700
                          : element.fontWeight === "medium"
                          ? 500
                          : 400,
                      color: element.color || config.textColor || "#0f172a",
                      lineHeight: 1.3,
                    }}
                  >
                    {formatTextContent(element.content || "")}
                  </div>
                </div>
              );
            }

            if (element.type === "image") {
              return (
                <div key={element.id} style={getAlignmentStyle(element.alignment)}>
                  {element.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={element.imageUrl}
                      alt="Invoice graphic"
                      style={{
                        maxWidth: `${element.width || 140}px`,
                        maxHeight: "120px",
                        objectFit: "contain",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: `${element.width || 140}px`,
                        height: "70px",
                        border: "2px dashed #cbd5e1",
                        borderRadius: "8px",
                        backgroundColor: "rgba(241, 245, 249, 0.8)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#94a3b8",
                        fontSize: "12px",
                        fontWeight: 500,
                        gap: "6px",
                      }}
                    >
                      <span>🖼️ Image</span>
                    </div>
                  )}
                </div>
              );
            }

            if (element.type === "table") {
              const tableItems =
                element.items && element.items.length > 0
                  ? element.items
                  : invoice.items;
              const tableLabels = element.tableLabels || invoice.tableLabels;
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
              const tableCalc = calculateInvoice(tableInvoice);

              return (
                <div key={element.id} className="my-4" style={getAlignmentStyle(element.alignment)}>
                  <div className="w-full">
                    {element.tableTitle && (
                      <h4 className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wide">
                        {element.tableTitle}
                      </h4>
                    )}
                    <ItemsTable
                      {...props}
                      invoice={tableInvoice}
                      calculation={tableCalc}
                    />
                  </div>
                </div>
              );
            }

            if (element.type === "subtotal") {
              const subtotalJustify =
                element.alignment === "left"
                  ? "flex-start"
                  : element.alignment === "center"
                  ? "center"
                  : "flex-end";

              const subtotalMargin =
                element.alignment === "left"
                  ? "0 auto 0 0"
                  : element.alignment === "center"
                  ? "0 auto"
                  : "0 0 0 auto";

              const subtotalMl =
                element.alignment === "left"
                  ? "0"
                  : "auto";

              const subtotalMr =
                element.alignment === "right"
                  ? "0"
                  : "auto";

              return (
                <div
                  key={element.id}
                  className="my-4 w-full break-inside-avoid"
                  style={{
                    display: "flex",
                    justifyContent: subtotalJustify,
                    width: "100%",
                    breakInside: "avoid",
                    pageBreakInside: "avoid",
                  }}
                >
                  <div style={{ margin: subtotalMargin, width: "100%", maxWidth: "20rem" }}>
                    <TotalsBlock
                      {...props}
                      invoice={combinedInvoice}
                      calculation={combinedCalculation}
                      className="!ml-0 !mr-0"
                      style={{
                        marginLeft: subtotalMl,
                        marginRight: subtotalMr,
                      }}
                    />
                  </div>
                </div>
              );
            }

            return null;
          })}

        {/* Fallback only if no elements exist at all */}
        {(!config.elements || config.elements.length === 0) && (
          <TotalsBlock {...props} className="mt-6" />
        )}
      </div>
    </div>
  );
}
