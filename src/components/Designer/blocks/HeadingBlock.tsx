import type { CSSProperties } from "react";
import type { DocData, HeadingBlock as HeadingBlockT } from "../../../types";
import { interpolate } from "../../../lib/resolve";

export function HeadingBlock({ block, data }: { block: HeadingBlockT; data: DocData }) {
  const text = interpolate(block.text, data);
  const s = block.style;
  const sizeByLevel = { 1: 28, 2: 20, 3: 16 };
  const style: CSSProperties = {
    fontSize: s.fontSize ?? sizeByLevel[block.level],
    fontWeight: s.fontWeight ?? (block.level === 1 ? 700 : 600),
    color: s.color ?? "#1a1a1a",
    textAlign: s.align ?? "left",
    fontStyle: s.italic ? "italic" : "normal",
    textDecoration: s.underline ? "underline" : "none",
    letterSpacing: s.letterSpacing,
    textTransform: s.textTransform,
    marginTop: s.marginTop ?? 0,
    marginBottom: s.marginBottom ?? 8,
    lineHeight: 1.2,
  };
  return <div style={style}>{text || " "}</div>;
}
