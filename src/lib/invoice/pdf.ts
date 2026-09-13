export async function generatePdfFromElement(
  element: HTMLElement,
  filename: string,
  customDimensions?: { width: number; height: number },
): Promise<void> {
  const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
  ]);

  const customWidthMm = customDimensions?.width && customDimensions.width > 50 ? customDimensions.width : 210;
  const customHeightMm = customDimensions?.height && customDimensions.height > 50 ? customDimensions.height : 297;
  const targetWidthPx = Math.round(customWidthMm * 3.7795);
  const targetHeightPx = Math.round(customHeightMm * 3.7795);

  // Wait for all images inside the element to finish loading
  const images = element.querySelectorAll("img");
  await Promise.all(
    Array.from(images).map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalHeight > 0) {
            resolve();
          } else {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          }
        }),
    ),
  );

  // Create a hidden container to hold a clone of the element.
  // This prevents the visible "zoom in / zoom out" flicker on the live UI.
  const cloneContainer = document.createElement("div");
  cloneContainer.style.position = "fixed";
  cloneContainer.style.left = "0px";
  cloneContainer.style.top = "0px";
  cloneContainer.style.zIndex = "-999999";
  cloneContainer.style.pointerEvents = "none";
  
  const elementClone = element.cloneNode(true) as HTMLElement;
  cloneContainer.appendChild(elementClone);
  document.body.appendChild(cloneContainer);

  // Ensure the clone matches exact target page dimensions without margin or transform
  elementClone.style.width = `${targetWidthPx}px`;
  elementClone.style.minWidth = `${targetWidthPx}px`;
  elementClone.style.maxWidth = `${targetWidthPx}px`;
  elementClone.style.minHeight = `${targetHeightPx}px`;
  elementClone.style.margin = "0";
  elementClone.style.overflow = "visible";
  elementClone.style.transform = "none";

  // Small delay for style recalculation
  await new Promise((r) => setTimeout(r, 50));

  try {
    const canvas = await html2canvas(elementClone, {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      logging: false,
      backgroundColor: element.style.backgroundColor || "#ffffff",
      onclone: (clonedDoc, clonedElement) => {
        const head = clonedDoc.head || clonedDoc.getElementsByTagName("head")[0];
        if (head) {
          // Set base href so relative font, image, and style URLs resolve correctly in about:blank iframe
          const base = clonedDoc.createElement("base");
          base.href = window.location.origin + "/";
          head.prepend(base);

          // Copy all stylesheets and inline styles into a master <style> tag
          const masterStyle = clonedDoc.createElement("style");
          let cssRulesText = "";

          // 1. Existing <style> contents
          document.querySelectorAll("style").forEach((st) => {
            cssRulesText += (st.textContent || "") + "\n";
          });

          // 2. CSS rules from document.styleSheets
          Array.from(document.styleSheets).forEach((sheet) => {
            try {
              if (sheet.cssRules) {
                Array.from(sheet.cssRules).forEach((rule) => {
                  cssRulesText += rule.cssText + "\n";
                });
              }
            } catch {
              if (sheet.href) {
                cssRulesText += `@import url("${sheet.href}");\n`;
              }
            }
          });

          masterStyle.textContent =
            cssRulesText +
            `\n tr, thead, .break-inside-avoid, [data-pdf-avoid-break] { break-inside: avoid !important; page-break-inside: avoid !important; }\n`;
          head.appendChild(masterStyle);
        }

        // Reset document margins
        clonedDoc.documentElement.style.margin = "0";
        clonedDoc.documentElement.style.padding = "0";
        clonedDoc.documentElement.style.width = `${targetWidthPx}px`;

        clonedDoc.body.style.margin = "0";
        clonedDoc.body.style.padding = "0";
        clonedDoc.body.style.width = `${targetWidthPx}px`;

        // Ensure cloned element and all its parent containers have zero margins and no transform constraints
        let parent = clonedElement.parentElement;
        while (parent && parent !== clonedDoc.body) {
          parent.style.overflow = "visible";
          parent.style.width = `${targetWidthPx}px`;
          parent.style.minWidth = `${targetWidthPx}px`;
          parent.style.maxWidth = "none";
          parent.style.transform = "none";
          parent.style.margin = "0";
          parent.style.padding = "0";
          parent = parent.parentElement;
        }

        clonedElement.style.width = `${targetWidthPx}px`;
        clonedElement.style.minWidth = `${targetWidthPx}px`;
        clonedElement.style.maxWidth = `${targetWidthPx}px`;
        clonedElement.style.minHeight = `${targetHeightPx}px`;
        clonedElement.style.transform = "none";
        clonedElement.style.margin = "0";
        clonedElement.style.overflow = "visible";
      },
    });

    let imgData = canvas.toDataURL("image/png");
    let imgFormat = "PNG";
    if (!imgData || imgData === "data:," || !imgData.startsWith("data:image/png")) {
      imgData = canvas.toDataURL("image/jpeg", 0.98);
      imgFormat = "JPEG";
    }

    const pdf = new jsPDF({
      orientation: customWidthMm > customHeightMm ? "landscape" : "portrait",
      unit: "mm",
      format: [customWidthMm, customHeightMm],
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // If the content fits within one page (with 5% tolerance for rounding),
    // scale it to fill the page height so background covers the entire page
    if (imgHeight <= pageHeight * 1.05) {
      const fitHeight = Math.max(pageHeight, imgHeight);
      pdf.addImage(imgData, imgFormat, 0, 0, imgWidth, fitHeight);
    } else {
      // Content genuinely needs multiple pages
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, imgFormat, 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, imgFormat, 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
    }

    pdf.save(filename);
  } finally {
    // Clean up the cloned container
    if (cloneContainer.parentNode) {
      cloneContainer.parentNode.removeChild(cloneContainer);
    }
  }
}

export function printElement(element: HTMLElement): void {
  const win = window.open("", "_blank", "width=900,height=700");
  if (!win) { window.print(); return; }

  // 1. Collect all page styles so Tailwind classes work in print window
  const styles = Array.from(document.styleSheets)
    .flatMap((sheet) => {
      try {
        return Array.from(sheet.cssRules).map((r) => r.cssText);
      } catch {
        return sheet.href ? [`@import url("${sheet.href}");`] : [];
      }
    })
    .join("\n");

  // 2. Clone element and remove preview constraints
  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.cssText = "max-width:100%;width:100%;box-shadow:none;min-height:auto";

  // 3. Write print document
  win.document.write(`<!DOCTYPE html>
<html><head><title>Invoice</title>
<style>
${styles}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff;font-family:system-ui,-apple-system,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
@page{size:A4;margin:0}
.invoice-preview-root{max-width:100%!important;width:100%!important;box-shadow:none!important;min-height:auto!important}
</style>
</head><body>${clone.outerHTML}</body></html>`);
  win.document.close();

  // 4. Wait for images then print
  const imgs = Array.from(win.document.querySelectorAll("img"));
  Promise.all(
    imgs.map((img) =>
      img.complete && img.naturalHeight > 0
        ? Promise.resolve()
        : new Promise<void>((r) => { img.onload = img.onerror = () => r(); })
    )
  ).then(() => {
    setTimeout(() => { win.focus(); win.print(); }, 300);
  });
}
