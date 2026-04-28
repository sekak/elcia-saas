import type { CSSProperties } from "react";
import type { DocData, SummaryBlock as SummaryBlockT } from "../../../types";
import { asString, resolve } from "../../../lib/resolve";

export function SummaryBlock({ block, data }: { block: SummaryBlockT; data: DocData }) {
  const s = block.style;
  const align = block.align ?? "right";
  const wrap: CSSProperties = {
    display: "flex",
    justifyContent: align === "right" ? "flex-end" : "flex-start",
    marginTop: s.marginTop ?? 8,
    marginBottom: s.marginBottom ?? 8,
  };
  const box: CSSProperties = {
    minWidth: 260,
    background: s.background,
    padding: s.padding ?? 8,
    borderRadius: s.borderRadius,
    border: s.borderWidth ? `${s.borderWidth}px solid ${s.borderColor ?? "#e8e8e8"}` : undefined,
    fontSize: s.fontSize ?? 13,
    color: s.color ?? "#333",
  };
  return (
    <div style={wrap}>
      <div style={box}>
        {block.rows.map((r, i) => {
          const value = asString(resolve(data, r.valuePath));
          const emphasis = r.emphasis;
          return (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", gap: 24,
              padding: "6px 4px",
              borderTop: emphasis ? "2px solid #1a1a1a" : "1px solid #efefef",
              fontWeight: emphasis ? 700 : 400,
              fontSize: emphasis ? (s.fontSize ?? 13) + 2 : (s.fontSize ?? 13),
            }}>
              <span style={{ color: emphasis ? "#1a1a1a" : "#888" }}>{r.label}</span>
              <span>{value || "—"}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
