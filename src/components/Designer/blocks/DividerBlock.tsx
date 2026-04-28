import type { DividerBlock as DividerBlockT } from "../../../types";

export function DividerBlock({ block }: { block: DividerBlockT }) {
  const s = block.style;
  return (
    <hr style={{
      border: "none",
      borderTop: `${s.borderWidth ?? 1}px solid ${s.borderColor ?? "#e0e0e0"}`,
      marginTop: s.marginTop ?? 12,
      marginBottom: s.marginBottom ?? 12,
    }} />
  );
}
