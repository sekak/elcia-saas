import type { CSSProperties } from "react";
import type { DocData, ImageBlock as ImageBlockT } from "../../../types";
import { interpolate } from "../../../lib/resolve";

export function ImageBlock({ block, data }: { block: ImageBlockT; data: DocData }) {
  const src = interpolate(block.src, data);
  const s = block.style;
  const wrap: CSSProperties = {
    textAlign: s.align ?? "left",
    marginTop: s.marginTop ?? 0,
    marginBottom: s.marginBottom ?? 8,
  };
  const img: CSSProperties = {
    maxWidth: "100%",
    height: s.height ?? "auto",
    width: s.width,
    borderRadius: s.borderRadius,
    objectFit: "contain",
  };
  if (!src) {
    return (
      <div style={{
        ...wrap,
        background: "#f3f3ee", border: "1px dashed #ccc", borderRadius: 6,
        padding: 24, color: "#aaa", fontSize: 12, textAlign: "center",
      }}>
        Image (aucune source)
      </div>
    );
  }
  return (
    <div style={wrap}>
      <img src={src} alt={block.alt || ""} style={img} />
    </div>
  );
}
