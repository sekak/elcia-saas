import type { Block, DocData } from "../../types";
import { HeadingBlock } from "./blocks/HeadingBlock";
import { TextBlock } from "./blocks/TextBlock";
import { ImageBlock } from "./blocks/ImageBlock";
import { FieldBlock } from "./blocks/FieldBlock";
import { FieldGroupBlock } from "./blocks/FieldGroupBlock";
import { TableBlock } from "./blocks/TableBlock";
import { SummaryBlock } from "./blocks/SummaryBlock";
import { SpacerBlock } from "./blocks/SpacerBlock";
import { DividerBlock } from "./blocks/DividerBlock";

export function BlockRenderer({ block, data }: { block: Block; data: DocData }) {
  switch (block.type) {
    case "heading":    return <HeadingBlock block={block} data={data} />;
    case "text":       return <TextBlock block={block} data={data} />;
    case "image":      return <ImageBlock block={block} data={data} />;
    case "field":      return <FieldBlock block={block} data={data} />;
    case "fieldGroup": return <FieldGroupBlock block={block} data={data} />;
    case "table":      return <TableBlock block={block} data={data} />;
    case "summary":    return <SummaryBlock block={block} data={data} />;
    case "spacer":     return <SpacerBlock block={block} />;
    case "divider":    return <DividerBlock block={block} />;
  }
}
