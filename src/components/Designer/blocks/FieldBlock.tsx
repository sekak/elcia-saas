import type { CSSProperties } from "react";
import type { DocData, FieldBlock as FieldBlockT } from "../../../types";
import { asString, resolve } from "../../../lib/resolve";

export function FieldBlock({ block, data }: { block: FieldBlockT; data: DocData }) {
  const value = asString(resolve(data, block.valuePath));
  const s = block.style;
  const baseStyle: CSSProperties = {
    fontSize: s.fontSize ?? 13,
    fontWeight: s.fontWeight ?? 400,
    color: s.color ?? "#333",
    textAlign: s.align ?? "left",
    marginTop: s.marginTop ?? 0,
    marginBottom: s.marginBottom ?? 4,
  };
  if (block.inline === false) {
    return (
      <div style={baseStyle}>
        <div style={{ fontSize: 10, fontWeight: 600, color: "#999", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 2 }}>{block.label}</div>
        <div>{value || "—"}</div>
      </div>
    );
  }
  return (
    <div style={{ ...baseStyle, display: "flex", gap: 6 }}>
      <span style={{ color: "#888" }}>{block.label}</span>
      <span style={{ fontWeight: s.fontWeight ?? 500 }}>{value || "—"}</span>
    </div>
  );
}
