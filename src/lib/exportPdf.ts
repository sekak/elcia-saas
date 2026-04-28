import html2pdf from "html2pdf.js";

/**
 * The canvas page already has CSS padding equal to template.page.margin (in mm),
 * which becomes the visible document margin. We therefore pass margin: 0 to
 * html2pdf so we don't double up, and scale the captured node to A4.
 */
export async function exportNodeToPdf(node: HTMLElement, filename: string): Promise<void> {
  const root = document.body;
  root.classList.add("elcia-exporting");
  try {
    await html2pdf()
      .set({
        margin: 0,
        filename: filename.endsWith(".pdf") ? filename : `${filename}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff", windowWidth: node.scrollWidth },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"] },
      })
      .from(node)
      .save();
  } finally {
    root.classList.remove("elcia-exporting");
  }
}
