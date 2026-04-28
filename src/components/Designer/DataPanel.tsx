import { useEffect, useRef, useState } from "react";
import type { DocData } from "../../types";

type Props = {
  data: DocData;
  onChange: (next: DocData) => void;
};

export function DataPanel({ data, onChange }: Props) {
  const [text, setText] = useState(() => JSON.stringify(data, null, 2));
  const [error, setError] = useState<string | null>(null);
  const debounceRef = useRef<number | null>(null);
  const lastValidRef = useRef<string>(JSON.stringify(data));

  useEffect(() => {
    const incoming = JSON.stringify(data, null, 2);
    if (incoming !== lastValidRef.current) {
      setText(incoming);
      lastValidRef.current = JSON.stringify(data);
      setError(null);
    }
  }, [data]);

  const handleChange = (next: string) => {
    setText(next);
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      try {
        const parsed = JSON.parse(next);
        if (typeof parsed !== "object" || parsed === null) {
          setError("Le JSON doit être un objet.");
          return;
        }
        setError(null);
        lastValidRef.current = JSON.stringify(parsed);
        onChange(parsed as DocData);
      } catch (e) {
        setError(e instanceof Error ? e.message : "JSON invalide");
      }
    }, 300);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderBottom: "1px solid #e4e2dd" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", flex: 1 }}>
          Données (JSON)
        </div>
        <span style={{
          fontSize: 10, padding: "2px 7px", borderRadius: 20,
          background: error ? "#FAEEDA" : "#EAF3DE",
          color: error ? "#854F0B" : "#3B6D11",
        }}>{error ? "Erreur" : "OK"}</span>
      </div>
      <textarea
        value={text}
        onChange={e => handleChange(e.target.value)}
        spellCheck={false}
        style={{
          flex: 1, border: "none", outline: "none", padding: 10,
          fontFamily: "ui-monospace, 'SF Mono', monospace", fontSize: 11, lineHeight: 1.5,
          resize: "none", background: "#fafaf6", color: "#333",
        }}
      />
      {error && (
        <div style={{ padding: "6px 12px", background: "#FAEEDA", color: "#854F0B", fontSize: 11, borderTop: "1px solid #f0e0c0" }}>
          {error}
        </div>
      )}
    </div>
  );
}
