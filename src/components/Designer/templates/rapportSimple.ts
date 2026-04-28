import type { Template } from "../../../types";

export const rapportSimple: Template = {
  id: "builtin-rapport-simple",
  name: "Rapport Simple",
  description: "Mise en page épurée : titre coloré, table classique. Convient à tout type de document.",
  builtIn: true,
  createdAt: "",
  page: { size: "A4", margin: 14, background: "#ffffff" },
  theme: { primary: "#2A6FDB", font: "'Inter', system-ui, sans-serif" },
  blocks: [
    {
      id: "h-title",
      type: "heading",
      text: "{{document.type}} — {{company.name}}",
      level: 1,
      style: { color: "#2A6FDB", fontSize: 30, fontWeight: 700, marginBottom: 6 },
    },
    {
      id: "t-meta",
      type: "text",
      html: "Date : {{document.date}} — Réf. {{document.id}}",
      style: { color: "#888", fontSize: 12, marginBottom: 24 },
    },
    {
      id: "h-section",
      type: "heading",
      text: "Détail",
      level: 3,
      style: { fontSize: 14, fontWeight: 600, color: "#333", marginBottom: 8 },
    },
    {
      id: "tab-items",
      type: "table",
      rowsPath: "items",
      columns: [
        { label: "Désignation", path: "title", align: "left" },
        { label: "Total", path: "total", align: "right", width: "120px" },
      ],
      style: {
        headerBg: "#2A6FDB", headerColor: "#ffffff", headerWeight: 600,
        borderColor: "#eaeaea", fontSize: 13, cellPadding: 10,
        marginBottom: 16,
      },
    },
    {
      id: "sum-total",
      type: "summary",
      align: "right",
      rows: [
        { label: "Total TTC", valuePath: "summary.total_ttc", emphasis: true },
      ],
      style: { fontSize: 14, marginBottom: 18 },
    },
    {
      id: "t-notes",
      type: "text",
      html: "{{intro.text}}",
      style: { color: "#666", fontSize: 12, italic: true, marginTop: 12 },
    },
  ],
};
