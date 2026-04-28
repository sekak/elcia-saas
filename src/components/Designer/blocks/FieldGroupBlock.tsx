import type { CSSProperties } from "react";
import type { DocData, FieldGroupBlock as FieldGroupBlockT } from "../../../types";
import { asString, resolve } from "../../../lib/resolve";

export function FieldGroupBlock({ block, data }: { block: FieldGroupBlockT; data: DocData }) {
  const s = block.style;
  const wrap: CSSProperties = {
    background: s.background,
    padding: s.padding,
    borderRadius: s.borderRadius,
    border: s.borderWidth ? `${s.borderWidth}px solid ${s.borderColor ?? "#e8e8e8"}` : undefined,
    marginTop: s.marginTop ?? 0,
    marginBottom: s.marginBottom ?? 12,
    color: s.color ?? "#333",
    fontSize: s.fontSize ?? 12,
  };
  const grid: CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${block.columns}, 1fr)`,
    gap: "4px 24px",
  };
  return (
    <div style={wrap}>
      {block.title && (
        <div style={{ fontSize: 10, fontWeight: 700, color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
          {block.title}
        </div>
      )}
      <div style={grid}>
        {block.items.map((item, i) => {
          const value = asString(resolve(data, item.valuePath));
          return (
            <div key={i} style={{ display: "flex", gap: 6, lineHeight: 1.5 }}>
              <span style={{ color: "#888", minWidth: 70 }}>{item.label}</span>
              <span style={{ fontWeight: 500 }}>{value || "—"}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
