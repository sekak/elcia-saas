import type { Block, BlockType } from "../../types";

let counter = 0;
function nextId(prefix: string): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}`;
}

export function createDefaultBlock(type: BlockType): Block {
  switch (type) {
    case "heading":
      return { id: nextId("h"), type: "heading", text: "Nouveau titre", level: 2, style: { fontSize: 20, fontWeight: 600, marginBottom: 8 } };
    case "text":
      return { id: nextId("t"), type: "text", html: "Saisissez votre texte ici. Vous pouvez utiliser <strong>{{path.vers.donnée}}</strong>.", style: { fontSize: 13, color: "#333", marginBottom: 8 } };
    case "image":
      return { id: nextId("img"), type: "image", src: "", style: { align: "left", marginBottom: 8 } };
    case "field":
      return { id: nextId("f"), type: "field", label: "Label", valuePath: "", inline: true, style: { fontSize: 13, marginBottom: 4 } };
    case "fieldGroup":
      return {
        id: nextId("fg"), type: "fieldGroup", title: "Groupe", columns: 2,
        items: [{ label: "Champ 1", valuePath: "" }, { label: "Champ 2", valuePath: "" }],
        style: { background: "#fafafa", padding: 12, borderRadius: 8, fontSize: 12, marginBottom: 12 },
      };
    case "table":
      return {
        id: nextId("tab"), type: "table", rowsPath: "items",
        columns: [
          { label: "Colonne 1", path: "title", align: "left" },
          { label: "Colonne 2", path: "total", align: "right", width: "120px" },
        ],
        style: { headerBg: "#2A6FDB", headerColor: "#ffffff", headerWeight: 600, borderColor: "#eaeaea", fontSize: 12, cellPadding: 9, marginBottom: 12 },
      };
    case "summary":
      return {
        id: nextId("sum"), type: "summary", align: "right",
        rows: [
          { label: "Total HT", valuePath: "summary.total_ht" },
          { label: "TVA", valuePath: "summary.tax_amount" },
          { label: "Total TTC", valuePath: "summary.total_ttc", emphasis: true },
        ],
        style: { fontSize: 13, marginBottom: 12 },
      };
    case "spacer":
      return { id: nextId("sp"), type: "spacer", height: 16 };
    case "divider":
      return { id: nextId("dv"), type: "divider", style: { borderColor: "#e0e0e0", borderWidth: 1, marginTop: 8, marginBottom: 8 } };
  }
}

export const blockTypeMeta: Record<BlockType, { label: string; description: string; icon: string }> = {
  heading:    { label: "Titre",        description: "Titre H1, H2 ou H3", icon: "T" },
  text:       { label: "Paragraphe",   description: "Texte libre, supporte HTML inline et {{paths}}", icon: "¶" },
  image:      { label: "Image",        description: "Logo ou illustration (URL ou {{path}})", icon: "🖼" },
  field:      { label: "Champ",        description: "Label : valeur, lié à un chemin", icon: "▸" },
  fieldGroup: { label: "Groupe",       description: "Plusieurs champs en grille", icon: "⊞" },
  table:      { label: "Table",        description: "Liste de lignes liée à un tableau", icon: "▦" },
  summary:    { label: "Récapitulatif",description: "Lignes label/valeur, ligne totale en gras", icon: "Σ" },
  spacer:     { label: "Espace",       description: "Espace vertical configurable", icon: "↕" },
  divider:    { label: "Séparateur",   description: "Trait horizontal", icon: "—" },
};

export const allBlockTypes: BlockType[] = [
  "heading", "text", "image", "field", "fieldGroup", "table", "summary", "spacer", "divider",
];
