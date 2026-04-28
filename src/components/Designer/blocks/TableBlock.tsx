import type { CSSProperties } from "react";
import type { DocData, TableBlock as TableBlockT } from "../../../types";
import { asString, resolve } from "../../../lib/resolve";

export function TableBlock({ block, data }: { block: TableBlockT; data: DocData }) {
  const rows = resolve(data, block.rowsPath);
  const list = Array.isArray(rows) ? rows : [];
  const s = block.style;
  const headerBg = s.headerBg ?? "#2A6FDB";
  const headerColor = s.headerColor ?? "#ffffff";
  const headerWeight = s.headerWeight ?? 600;
  const fontSize = s.fontSize ?? 12;
  const cellPadding = s.cellPadding ?? 10;
  const borderColor = s.borderColor ?? "#e6e6e6";
  const tableStyle: CSSProperties = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize,
    marginTop: s.marginTop ?? 0,
    marginBottom: s.marginBottom ?? 12,
  };
  return (
    <table style={tableStyle}>
      <thead>
        <tr>
          {block.columns.map((col, ci) => (
            <th key={ci} style={{
              background: headerBg, color: headerColor, fontWeight: headerWeight,
              padding: cellPadding, textAlign: col.align ?? "left",
              width: col.width, fontSize, letterSpacing: "0.02em",
            }}>{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {list.length === 0 ? (
          <tr>
            <td colSpan={block.columns.length} style={{ padding: cellPadding, color: "#bbb", fontStyle: "italic", textAlign: "center", borderBottom: `1px solid ${borderColor}` }}>
              Aucune donnée pour {block.rowsPath || "(chemin non défini)"}
            </td>
          </tr>
        ) : list.map((row, ri) => (
          <tr key={ri} style={{ background: s.rowAltBg && ri % 2 === 1 ? s.rowAltBg : undefined }}>
            {block.columns.map((col, ci) => (
              <td key={ci} style={{
                padding: cellPadding, textAlign: col.align ?? "left",
                borderBottom: `1px solid ${borderColor}`, color: "#333",
              }}>
                {asString(resolve(row, col.path))}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
