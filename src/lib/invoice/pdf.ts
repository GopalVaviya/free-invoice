export async function generatePdfFromElement(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
  ]);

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

  // Save the original styles so we can restore them after capture
  const originalStyle = element.style.cssText;

  // Temporarily set exact A4 width and remove minHeight
  // so html2canvas captures only the actual content height
  element.style.width = "794px";
  element.style.minWidth = "794px";
  element.style.maxWidth = "794px";
  element.style.minHeight = "auto";
  element.style.overflow = "visible";
  element.style.transform = "none";

  // Small delay for style recalculation
  await new Promise((r) => setTimeout(r, 50));

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: "#ffffff",
      windowWidth: 1200,
      width: 794,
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

          masterStyle.textContent = cssRulesText;
          head.appendChild(masterStyle);
        }

        // Ensure cloned element maintains full A4 desktop width and is not constrained
        clonedElement.style.width = "794px";
        clonedElement.style.minWidth = "794px";
        clonedElement.style.maxWidth = "794px";
        clonedElement.style.overflow = "visible";

        // Remove any container constraints on parent elements
        let parent = clonedElement.parentElement;
        while (parent && parent !== clonedDoc.body) {
          parent.style.overflow = "visible";
          parent.style.width = "auto";
          parent.style.maxWidth = "none";
          parent = parent.parentElement;
        }
      },
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();   // 210mm
    const pageHeight = pdf.internal.pageSize.getHeight();  // 297mm
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // If the content fits within one page (with 5% tolerance for rounding),
    // scale it to exactly one page to avoid a near-empty second page
    if (imgHeight <= pageHeight * 1.05) {
      const fitHeight = Math.min(imgHeight, pageHeight);
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, fitHeight);
    } else {
      // Content genuinely needs multiple pages
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
    }

    pdf.save(filename);
  } finally {
    // Restore original styles
    element.style.cssText = originalStyle;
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
