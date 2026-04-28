import type { SpacerBlock as SpacerBlockT } from "../../../types";

export function SpacerBlock({ block }: { block: SpacerBlockT }) {
  return <div style={{ height: block.height }} />;
}
