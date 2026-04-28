export type TextStyle = {
  fontSize?: number;
  fontWeight?: number | "normal" | "bold";
  color?: string;
  align?: "left" | "center" | "right";
  italic?: boolean;
  underline?: boolean;
  letterSpacing?: number;
  textTransform?: "none" | "uppercase" | "lowercase";
  marginTop?: number;
  marginBottom?: number;
};

export type BoxStyle = {
  background?: string;
  padding?: number;
  borderRadius?: number;
  borderColor?: string;
  borderWidth?: number;
  marginTop?: number;
  marginBottom?: number;
  align?: "left" | "center" | "right";
  width?: number | string;
  height?: number;
};

export type TableColumn = {
  label: string;
  path: string;
  align?: "left" | "right" | "center";
  width?: string;
};

export type TableStyle = {
  headerBg?: string;
  headerColor?: string;
  headerWeight?: number;
  rowAltBg?: string;
  borderColor?: string;
  fontSize?: number;
  cellPadding?: number;
  marginTop?: number;
  marginBottom?: number;
};

export type SummaryRow = {
  label: string;
  valuePath: string;
  emphasis?: boolean;
};

export type FieldGroupItem = {
  label: string;
  valuePath: string;
};

export type BlockWidth = "100" | "75" | "67" | "50" | "33" | "25";

export type BlockLayout = {
  width?: BlockWidth;
  align?: "start" | "center" | "end";
};

type BlockBase = { id: string; layout?: BlockLayout };

export type HeadingBlock = BlockBase & {
  type: "heading";
  text: string;
  level: 1 | 2 | 3;
  style: TextStyle;
};

export type TextBlock = BlockBase & {
  type: "text";
  html: string;
  style: TextStyle;
};

export type ImageBlock = BlockBase & {
  type: "image";
  src: string;
  alt?: string;
  style: BoxStyle;
};

export type FieldBlock = BlockBase & {
  type: "field";
  label: string;
  valuePath: string;
  inline?: boolean;
  style: TextStyle;
};

export type FieldGroupBlock = BlockBase & {
  type: "fieldGroup";
  title?: string;
  items: FieldGroupItem[];
  columns: 1 | 2 | 3;
  style: BoxStyle & TextStyle;
};

export type TableBlock = BlockBase & {
  type: "table";
  rowsPath: string;
  columns: TableColumn[];
  style: TableStyle;
};

export type SummaryBlock = BlockBase & {
  type: "summary";
  rows: SummaryRow[];
  align?: "left" | "right";
  style: BoxStyle & TextStyle;
};

export type SpacerBlock = BlockBase & {
  type: "spacer";
  height: number;
};

export type DividerBlock = BlockBase & {
  type: "divider";
  style: BoxStyle;
};

export type Block =
  | HeadingBlock
  | TextBlock
  | ImageBlock
  | FieldBlock
  | FieldGroupBlock
  | TableBlock
  | SummaryBlock
  | SpacerBlock
  | DividerBlock;

export type BlockType = Block["type"];

export type Template = {
  id: string;
  name: string;
  description?: string;
  page: { size: "A4"; margin: number; background: string };
  theme: { primary: string; font: string };
  blocks: Block[];
  createdAt: string;
  builtIn?: boolean;
};

export type DocData = Record<string, unknown>;
