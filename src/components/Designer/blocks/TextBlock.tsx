import type { CSSProperties } from "react";
import type { DocData, TextBlock as TextBlockT } from "../../../types";
import { interpolate } from "../../../lib/resolve";

export function TextBlock({ block, data }: { block: TextBlockT; data: DocData }) {
  const html = interpolate(block.html, data);
  const s = block.style;
  const style: CSSProperties = {
    fontSize: s.fontSize ?? 13,
    fontWeight: s.fontWeight ?? 400,
    color: s.color ?? "#333",
    textAlign: s.align ?? "left",
    fontStyle: s.italic ? "italic" : "normal",
    textDecoration: s.underline ? "underline" : "none",
    letterSpacing: s.letterSpacing,
    textTransform: s.textTransform,
    marginTop: s.marginTop ?? 0,
    marginBottom: s.marginBottom ?? 8,
    lineHeight: 1.55,
    whiteSpace: "pre-wrap",
  };
  return <div style={style} dangerouslySetInnerHTML={{ __html: html }} />;
}
