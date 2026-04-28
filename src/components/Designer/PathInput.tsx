import { useMemo, useState } from "react";
import type { DocData } from "../../types";
import { collectPaths } from "../../lib/pathSuggest";

type Props = {
  value: string;
  onChange: (next: string) => void;
  data: DocData;
  arraysOnly?: boolean;
  placeholder?: string;
};

export function PathInput({ value, onChange, data, arraysOnly, placeholder }: Props) {
  const [focused, setFocused] = useState(false);
  const all = useMemo(() => collectPaths(data), [data]);
  const filtered = useMemo(() => {
    let list = all;
    if (arraysOnly) list = list.filter(p => p.isArray);
    const q = value.trim().toLowerCase();
    if (q) list = list.filter(p => p.path.toLowerCase().includes(q));
    return list.slice(0, 12);
  }, [all, value, arraysOnly]);

  return (
    <div style={{ position: "relative" }}>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
        placeholder={placeholder ?? (arraysOnly ? "ex. items" : "ex. company.name")}
        style={{
          width: "100%", padding: "6px 8px", fontSize: 12, fontFamily: "monospace",
          border: "1px solid #ddd", borderRadius: 6, outline: "none", boxSizing: "border-box",
        }}
      />
      {focused && filtered.length > 0 && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0, zIndex: 50,
          background: "#fff", border: "1px solid #ddd", borderRadius: 6,
          marginTop: 2, maxHeight: 220, overflowY: "auto",
          boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
        }}>
          {filtered.map(s => (
            <div
              key={s.path}
              onMouseDown={(e) => { e.preventDefault(); onChange(s.path); setFocused(false); }}
              style={{
                padding: "6px 8px", fontSize: 11, cursor: "pointer",
                display: "flex", justifyContent: "space-between", gap: 8,
                borderBottom: "1px solid #f3f3f3",
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#f5f8fe"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
            >
              <span style={{ fontFamily: "monospace", color: "#2A6FDB" }}>{s.path}</span>
              <span style={{ color: "#999", fontSize: 10, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 130 }}>{s.preview}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
