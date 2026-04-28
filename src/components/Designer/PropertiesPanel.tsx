import type { Block, BlockWidth, DocData } from "../../types";
import { PathInput } from "./PathInput";

type Props = {
  block: Block | null;
  data: DocData;
  onChange: (next: Block) => void;
};

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "6px 8px", fontSize: 12,
  border: "1px solid #ddd", borderRadius: 6, outline: "none", boxSizing: "border-box",
};

const labelStyle: React.CSSProperties = {
  fontSize: 10, fontWeight: 700, color: "#999", letterSpacing: "0.07em",
  textTransform: "uppercase", display: "block", marginBottom: 4, marginTop: 12,
};

const sectionTitle: React.CSSProperties = {
  fontSize: 11, fontWeight: 700, color: "#2A6FDB", letterSpacing: "0.05em",
  textTransform: "uppercase", marginTop: 18, marginBottom: 6, paddingBottom: 4,
  borderBottom: "1px solid #eaeaea",
};

function NumberRow({ label, value, onChange, min, max }: { label: string; value: number | undefined; onChange: (v: number | undefined) => void; min?: number; max?: number }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input
        type="number"
        value={value ?? ""}
        min={min}
        max={max}
        onChange={e => onChange(e.target.value === "" ? undefined : Number(e.target.value))}
        style={inputStyle}
      />
    </div>
  );
}

function ColorRow({ label, value, onChange }: { label: string; value: string | undefined; onChange: (v: string | undefined) => void }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <div style={{ display: "flex", gap: 6 }}>
        <input type="color" value={value || "#000000"} onChange={e => onChange(e.target.value)} style={{ width: 36, height: 30, padding: 0, border: "1px solid #ddd", borderRadius: 6, background: "#fff" }} />
        <input value={value || ""} onChange={e => onChange(e.target.value || undefined)} placeholder="#000000" style={{ ...inputStyle, flex: 1 }} />
      </div>
    </div>
  );
}

function TextRow({ label, value, onChange, placeholder, multiline }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; multiline?: boolean }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{ ...inputStyle, minHeight: 60, fontFamily: "inherit", resize: "vertical" }} />
        : <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={inputStyle} />}
    </div>
  );
}

function SelectRow<T extends string | number>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: { label: string; value: T }[] }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <select value={value} onChange={e => {
        const v = e.target.value;
        const opt = options.find(o => String(o.value) === v);
        if (opt) onChange(opt.value);
      }} style={inputStyle}>
        {options.map(o => <option key={String(o.value)} value={String(o.value)}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function PropertiesPanel({ block, data, onChange }: Props) {
  if (!block) {
    return (
      <div style={{ padding: 16, color: "#999", fontSize: 12, lineHeight: 1.6 }}>
        Sélectionnez un bloc dans la page pour modifier ses propriétés.
        <div style={{ marginTop: 14, padding: 12, background: "#f5f8fe", borderRadius: 8, fontSize: 11, color: "#2A6FDB" }}>
          💡 Astuce : utilisez la syntaxe <code style={{ background: "#fff", padding: "1px 4px", borderRadius: 3 }}>{"{{chemin.vers.donnée}}"}</code> dans n'importe quel texte pour insérer une valeur du JSON.
        </div>
      </div>
    );
  }

  const update = (patch: Partial<Block>) => {
    onChange({ ...block, ...patch } as Block);
  };

  const updateStyle = (patch: Record<string, unknown>) => {
    const current = "style" in block ? (block as { style: Record<string, unknown> }).style : {};
    onChange({ ...block, style: { ...current, ...patch } } as Block);
  };

  const updateLayout = (patch: Partial<NonNullable<Block["layout"]>>) => {
    onChange({ ...block, layout: { ...(block.layout ?? {}), ...patch } } as Block);
  };

  return (
    <div style={{ padding: 14, fontSize: 12 }}>
      <div style={{ fontSize: 10, fontWeight: 700, color: "#999", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 2 }}>
        Bloc
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a", marginBottom: 4 }}>
        {labelForType(block.type)}
      </div>

      <div style={sectionTitle}>Disposition</div>
      <SelectRow
        label="Largeur"
        value={block.layout?.width ?? "100"}
        onChange={(v) => updateLayout({ width: v as BlockWidth })}
        options={[
          { label: "Pleine largeur (100%)", value: "100" },
          { label: "3/4 (75%)", value: "75" },
          { label: "2/3 (67%)", value: "67" },
          { label: "1/2 (50%)", value: "50" },
          { label: "1/3 (33%)", value: "33" },
          { label: "1/4 (25%)", value: "25" },
        ]}
      />
      <SelectRow
        label="Alignement vertical"
        value={block.layout?.align ?? "start"}
        onChange={(v) => updateLayout({ align: v as "start" | "center" | "end" })}
        options={[
          { label: "Haut", value: "start" },
          { label: "Centre", value: "center" },
          { label: "Bas", value: "end" },
        ]}
      />
      <div style={{ fontSize: 10, color: "#999", marginTop: 6, lineHeight: 1.4 }}>
        💡 Deux blocs à 50% côte-à-côte tiennent sur une ligne. Les marges s'enroulent automatiquement.
      </div>

      {block.type === "heading" && (
        <>
          <div style={sectionTitle}>Contenu</div>
          <TextRow label="Texte (peut contenir {{path}})" value={block.text} onChange={v => update({ text: v })} multiline />
          <SelectRow label="Niveau" value={block.level} onChange={v => update({ level: v as 1 | 2 | 3 })}
            options={[{ label: "H1", value: 1 }, { label: "H2", value: 2 }, { label: "H3", value: 3 }]} />
          <div style={sectionTitle}>Style</div>
          <ColorRow label="Couleur" value={block.style.color} onChange={v => updateStyle({ color: v })} />
          <NumberRow label="Taille (px)" value={block.style.fontSize} onChange={v => updateStyle({ fontSize: v })} />
          <NumberRow label="Graisse" value={typeof block.style.fontWeight === "number" ? block.style.fontWeight : undefined} onChange={v => updateStyle({ fontWeight: v })} min={100} max={900} />
          <SelectRow label="Alignement" value={block.style.align ?? "left"} onChange={v => updateStyle({ align: v })}
            options={[{ label: "Gauche", value: "left" }, { label: "Centre", value: "center" }, { label: "Droite", value: "right" }]} />
          <NumberRow label="Marge bas" value={block.style.marginBottom} onChange={v => updateStyle({ marginBottom: v })} />
        </>
      )}

      {block.type === "text" && (
        <>
          <div style={sectionTitle}>Contenu</div>
          <TextRow label="HTML (peut contenir {{path}})" value={block.html} onChange={v => update({ html: v })} multiline />
          <div style={sectionTitle}>Style</div>
          <ColorRow label="Couleur" value={block.style.color} onChange={v => updateStyle({ color: v })} />
          <NumberRow label="Taille (px)" value={block.style.fontSize} onChange={v => updateStyle({ fontSize: v })} />
          <SelectRow label="Alignement" value={block.style.align ?? "left"} onChange={v => updateStyle({ align: v })}
            options={[{ label: "Gauche", value: "left" }, { label: "Centre", value: "center" }, { label: "Droite", value: "right" }]} />
          <NumberRow label="Marge bas" value={block.style.marginBottom} onChange={v => updateStyle({ marginBottom: v })} />
        </>
      )}

      {block.type === "image" && (
        <>
          <div style={sectionTitle}>Source</div>
          <label style={labelStyle}>URL ou chemin {"{{...}}"}</label>
          <PathInput value={block.src} onChange={v => update({ src: v })} data={data} placeholder="ex. {{company.logo}} ou https://..." />
          <TextRow label="Texte alt." value={block.alt ?? ""} onChange={v => update({ alt: v })} />
          <div style={sectionTitle}>Style</div>
          <SelectRow label="Alignement" value={block.style.align ?? "left"} onChange={v => updateStyle({ align: v })}
            options={[{ label: "Gauche", value: "left" }, { label: "Centre", value: "center" }, { label: "Droite", value: "right" }]} />
          <NumberRow label="Hauteur (px)" value={typeof block.style.height === "number" ? block.style.height : undefined} onChange={v => updateStyle({ height: v })} />
          <NumberRow label="Marge bas" value={block.style.marginBottom} onChange={v => updateStyle({ marginBottom: v })} />
        </>
      )}

      {block.type === "field" && (
        <>
          <div style={sectionTitle}>Contenu</div>
          <TextRow label="Label" value={block.label} onChange={v => update({ label: v })} />
          <label style={labelStyle}>Chemin de la valeur</label>
          <PathInput value={block.valuePath} onChange={v => update({ valuePath: v })} data={data} />
          <SelectRow label="Disposition" value={block.inline ? "inline" : "stacked"} onChange={v => update({ inline: v === "inline" })}
            options={[{ label: "En ligne", value: "inline" }, { label: "Empilé", value: "stacked" }]} />
        </>
      )}

      {block.type === "fieldGroup" && (
        <>
          <div style={sectionTitle}>Contenu</div>
          <TextRow label="Titre" value={block.title ?? ""} onChange={v => update({ title: v })} />
          <SelectRow label="Colonnes" value={block.columns} onChange={v => update({ columns: v as 1 | 2 | 3 })}
            options={[{ label: "1", value: 1 }, { label: "2", value: 2 }, { label: "3", value: 3 }]} />
          <label style={labelStyle}>Champs</label>
          {block.items.map((item, i) => (
            <div key={i} style={{ display: "grid", gap: 4, marginBottom: 8, padding: 8, background: "#fafafa", borderRadius: 6, border: "1px solid #eee" }}>
              <input value={item.label} onChange={e => {
                const next = [...block.items]; next[i] = { ...next[i], label: e.target.value };
                update({ items: next });
              }} placeholder="Label" style={inputStyle} />
              <PathInput value={item.valuePath} onChange={v => {
                const next = [...block.items]; next[i] = { ...next[i], valuePath: v };
                update({ items: next });
              }} data={data} />
              <button onClick={() => update({ items: block.items.filter((_, j) => j !== i) })}
                style={{ background: "none", border: "1px solid #f0e0e0", color: "#c00", borderRadius: 6, padding: "3px 8px", fontSize: 10, cursor: "pointer", justifySelf: "end" }}>
                Retirer
              </button>
            </div>
          ))}
          <button onClick={() => update({ items: [...block.items, { label: "Nouveau", valuePath: "" }] })}
            style={{ background: "none", border: "1px dashed #ccc", color: "#666", borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", width: "100%" }}>
            + Ajouter un champ
          </button>
          <div style={sectionTitle}>Style</div>
          <ColorRow label="Fond" value={block.style.background} onChange={v => updateStyle({ background: v })} />
          <NumberRow label="Padding" value={block.style.padding} onChange={v => updateStyle({ padding: v })} />
        </>
      )}

      {block.type === "table" && (
        <>
          <div style={sectionTitle}>Données</div>
          <label style={labelStyle}>Chemin du tableau</label>
          <PathInput value={block.rowsPath} onChange={v => update({ rowsPath: v })} data={data} arraysOnly />
          <label style={labelStyle}>Colonnes</label>
          {block.columns.map((col, i) => (
            <div key={i} style={{ display: "grid", gap: 4, marginBottom: 8, padding: 8, background: "#fafafa", borderRadius: 6, border: "1px solid #eee" }}>
              <input value={col.label} onChange={e => {
                const next = [...block.columns]; next[i] = { ...next[i], label: e.target.value };
                update({ columns: next });
              }} placeholder="Libellé" style={inputStyle} />
              <PathInput value={col.path} onChange={v => {
                const next = [...block.columns]; next[i] = { ...next[i], path: v };
                update({ columns: next });
              }} data={firstRow(data, block.rowsPath)} placeholder="ex. title" />
              <div style={{ display: "flex", gap: 4 }}>
                <select value={col.align ?? "left"} onChange={e => {
                  const next = [...block.columns]; next[i] = { ...next[i], align: e.target.value as "left" | "right" | "center" };
                  update({ columns: next });
                }} style={{ ...inputStyle, flex: 1 }}>
                  <option value="left">Gauche</option>
                  <option value="center">Centre</option>
                  <option value="right">Droite</option>
                </select>
                <input value={col.width ?? ""} onChange={e => {
                  const next = [...block.columns]; next[i] = { ...next[i], width: e.target.value || undefined };
                  update({ columns: next });
                }} placeholder="Largeur" style={{ ...inputStyle, width: 80 }} />
              </div>
              <button onClick={() => update({ columns: block.columns.filter((_, j) => j !== i) })}
                style={{ background: "none", border: "1px solid #f0e0e0", color: "#c00", borderRadius: 6, padding: "3px 8px", fontSize: 10, cursor: "pointer", justifySelf: "end" }}>
                Retirer
              </button>
            </div>
          ))}
          <button onClick={() => update({ columns: [...block.columns, { label: "Colonne", path: "", align: "left" }] })}
            style={{ background: "none", border: "1px dashed #ccc", color: "#666", borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", width: "100%" }}>
            + Ajouter une colonne
          </button>
          <div style={sectionTitle}>Style</div>
          <ColorRow label="Fond en-tête" value={block.style.headerBg} onChange={v => updateStyle({ headerBg: v })} />
          <ColorRow label="Texte en-tête" value={block.style.headerColor} onChange={v => updateStyle({ headerColor: v })} />
          <ColorRow label="Bordure" value={block.style.borderColor} onChange={v => updateStyle({ borderColor: v })} />
          <NumberRow label="Taille (px)" value={block.style.fontSize} onChange={v => updateStyle({ fontSize: v })} />
          <NumberRow label="Padding cellule" value={block.style.cellPadding} onChange={v => updateStyle({ cellPadding: v })} />
        </>
      )}

      {block.type === "summary" && (
        <>
          <div style={sectionTitle}>Lignes</div>
          {block.rows.map((row, i) => (
            <div key={i} style={{ display: "grid", gap: 4, marginBottom: 8, padding: 8, background: "#fafafa", borderRadius: 6, border: "1px solid #eee" }}>
              <input value={row.label} onChange={e => {
                const next = [...block.rows]; next[i] = { ...next[i], label: e.target.value };
                update({ rows: next });
              }} placeholder="Label" style={inputStyle} />
              <PathInput value={row.valuePath} onChange={v => {
                const next = [...block.rows]; next[i] = { ...next[i], valuePath: v };
                update({ rows: next });
              }} data={data} />
              <label style={{ fontSize: 11, color: "#555", display: "flex", alignItems: "center", gap: 6 }}>
                <input type="checkbox" checked={row.emphasis ?? false} onChange={e => {
                  const next = [...block.rows]; next[i] = { ...next[i], emphasis: e.target.checked };
                  update({ rows: next });
                }} />
                Mettre en évidence (gras + ligne supérieure)
              </label>
              <button onClick={() => update({ rows: block.rows.filter((_, j) => j !== i) })}
                style={{ background: "none", border: "1px solid #f0e0e0", color: "#c00", borderRadius: 6, padding: "3px 8px", fontSize: 10, cursor: "pointer", justifySelf: "end" }}>
                Retirer
              </button>
            </div>
          ))}
          <button onClick={() => update({ rows: [...block.rows, { label: "Total", valuePath: "" }] })}
            style={{ background: "none", border: "1px dashed #ccc", color: "#666", borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", width: "100%" }}>
            + Ajouter une ligne
          </button>
          <div style={sectionTitle}>Style</div>
          <SelectRow label="Alignement" value={block.align ?? "right"} onChange={v => update({ align: v as "left" | "right" })}
            options={[{ label: "Gauche", value: "left" }, { label: "Droite", value: "right" }]} />
          <NumberRow label="Taille (px)" value={block.style.fontSize} onChange={v => updateStyle({ fontSize: v })} />
        </>
      )}

      {block.type === "spacer" && (
        <>
          <div style={sectionTitle}>Style</div>
          <NumberRow label="Hauteur (px)" value={block.height} onChange={v => update({ height: v ?? 16 })} min={0} max={400} />
        </>
      )}

      {block.type === "divider" && (
        <>
          <div style={sectionTitle}>Style</div>
          <ColorRow label="Couleur" value={block.style.borderColor} onChange={v => updateStyle({ borderColor: v })} />
          <NumberRow label="Épaisseur (px)" value={block.style.borderWidth} onChange={v => updateStyle({ borderWidth: v })} min={1} max={10} />
          <NumberRow label="Marge haut" value={block.style.marginTop} onChange={v => updateStyle({ marginTop: v })} />
          <NumberRow label="Marge bas" value={block.style.marginBottom} onChange={v => updateStyle({ marginBottom: v })} />
        </>
      )}
    </div>
  );
}

function labelForType(type: Block["type"]): string {
  const labels: Record<Block["type"], string> = {
    heading: "Titre", text: "Paragraphe", image: "Image",
    field: "Champ", fieldGroup: "Groupe de champs",
    table: "Table", summary: "Récapitulatif",
    spacer: "Espace", divider: "Séparateur",
  };
  return labels[type];
}

function firstRow(data: DocData, rowsPath: string): DocData {
  if (!rowsPath) return data;
  const parts = rowsPath.split(".").filter(Boolean);
  let cur: unknown = data;
  for (const p of parts) {
    if (cur == null) return data;
    if (Array.isArray(cur)) {
      const i = Number(p);
      cur = Number.isInteger(i) ? cur[i] : undefined;
    } else if (typeof cur === "object") {
      cur = (cur as Record<string, unknown>)[p];
    } else {
      return data;
    }
  }
  if (Array.isArray(cur) && cur.length > 0 && typeof cur[0] === "object" && cur[0] != null) {
    return cur[0] as DocData;
  }
  return data;
}
