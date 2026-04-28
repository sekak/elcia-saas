import { useDraggable } from "@dnd-kit/core";
import type { BlockType } from "../../types";
import { allBlockTypes, blockTypeMeta } from "./blockDefaults";

function PaletteItem({ type }: { type: BlockType }) {
  const meta = blockTypeMeta[type];
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { source: "palette", blockType: type },
  });
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="elcia-palette-item"
      style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "9px 11px", borderRadius: 8,
        background: "#fff", border: "1px solid #e8e8e4",
        cursor: "grab", marginBottom: 6,
        opacity: isDragging ? 0.4 : 1,
        userSelect: "none", touchAction: "none",
        transition: "transform 0.08s, box-shadow 0.08s",
      }}
    >
      <span style={{
        width: 26, height: 26, borderRadius: 6, background: "#f3f3ee",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, color: "#2A6FDB", fontWeight: 600,
      }}>{meta.icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#1a1a1a" }}>{meta.label}</div>
        <div style={{ fontSize: 10, color: "#999", lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{meta.description}</div>
      </div>
    </div>
  );
}

export function BlockPalette() {
  return (
    <div style={{ padding: "12px 10px" }}>
      <div style={{ fontSize: 10, fontWeight: 700, color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", padding: "4px 4px 8px" }}>
        Blocs (glisser-déposer)
      </div>
      {allBlockTypes.map(type => <PaletteItem key={type} type={type} />)}
    </div>
  );
}
