import { forwardRef } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Block, DocData, Template } from "../../types";
import { BlockRenderer } from "./BlockRenderer";

const A4_WIDTH_MM = 210;
const PX_PER_MM = 3.78;
const A4_PX = Math.round(A4_WIDTH_MM * PX_PER_MM);

function SortableBlock({
  block, data, selected, onSelect, onDelete, onDuplicate,
}: {
  block: Block;
  data: DocData;
  selected: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.id,
    data: { source: "canvas" },
  });
  const width = block.layout?.width ?? "100";
  const align = block.layout?.align ?? "start";
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    alignSelf: align === "center" ? "center" : align === "end" ? "flex-end" : "flex-start",
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      data-width={width}
      onClick={(e) => { e.stopPropagation(); onSelect(); }}
      className={`elcia-block ${selected ? "is-selected" : ""}`}
    >
      <div className="elcia-block-handle" {...attributes} {...listeners} title="Glisser pour réorganiser">
        ⋮⋮
      </div>
      {selected && (
        <div className="elcia-block-actions">
          <button onClick={(e) => { e.stopPropagation(); onDuplicate(); }} title="Dupliquer">⧉</button>
          <button onClick={(e) => { e.stopPropagation(); onDelete(); }} title="Supprimer">×</button>
        </div>
      )}
      <BlockRenderer block={block} data={data} />
    </div>
  );
}

type CanvasProps = {
  template: Template;
  data: DocData;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
};

export const Canvas = forwardRef<HTMLDivElement, CanvasProps>(function Canvas(
  { template, data, selectedId, onSelect, onDelete, onDuplicate },
  ref,
) {
  const { setNodeRef, isOver } = useDroppable({ id: "canvas-drop", data: { source: "canvas" } });
  const ids = template.blocks.map(b => b.id);
  return (
    <div className="elcia-canvas-wrap" onClick={() => onSelect(null)}>
      <div
        ref={ref}
        className="elcia-page"
        style={{
          width: A4_PX,
          minHeight: A4_PX * Math.SQRT2,
          background: template.page.background,
          padding: `${template.page.margin}mm`,
          fontFamily: template.theme.font,
          margin: "0 auto",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          borderRadius: 4,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          <div ref={setNodeRef} className={`elcia-blocks ${isOver ? "is-drop-target" : ""}`}>
            {template.blocks.map(block => (
              <SortableBlock
                key={block.id}
                block={block}
                data={data}
                selected={selectedId === block.id}
                onSelect={() => onSelect(block.id)}
                onDelete={() => onDelete(block.id)}
                onDuplicate={() => onDuplicate(block.id)}
              />
            ))}
            {template.blocks.length === 0 && (
              <div className="elcia-empty">
                Glissez des blocs depuis la palette pour commencer
              </div>
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  );
});
