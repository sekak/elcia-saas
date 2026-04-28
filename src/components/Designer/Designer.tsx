import { useEffect, useMemo, useRef, useState } from "react";
import {
  DndContext, PointerSensor, useSensor, useSensors,
  type DragEndEvent, DragOverlay, type DragStartEvent,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import type { Block, BlockType, DocData, Template } from "../../types";
import { builtInTemplates } from "./templates";
import { createDefaultBlock, blockTypeMeta } from "./blockDefaults";
import { BlockPalette } from "./BlockPalette";
import { Canvas } from "./Canvas";
import { PropertiesPanel } from "./PropertiesPanel";
import { DataPanel } from "./DataPanel";
import { Toolbar } from "./Toolbar";
import { BlockRenderer } from "./BlockRenderer";
import {
  loadCurrentTemplateId, saveCurrentTemplateId,
  loadLastData, saveLastData,
  loadUserTemplates, saveUserTemplates,
} from "../../lib/storage";
import { exportNodeToPdf } from "../../lib/exportPdf";
import devisSampleData from "../../sample-data/devis.json";

function clone<T>(x: T): T {
  return JSON.parse(JSON.stringify(x));
}

export default function Designer() {
  const [userTemplates, setUserTemplates] = useState<Template[]>(() => loadUserTemplates());
  const [data, setData] = useState<DocData>(() => loadLastData() ?? (devisSampleData as DocData));

  const allTemplates = useMemo<Template[]>(
    () => [...builtInTemplates, ...userTemplates],
    [userTemplates],
  );

  const [currentTemplateId, setCurrentTemplateId] = useState<string>(() => {
    const saved = loadCurrentTemplateId();
    if (saved && [...builtInTemplates, ...loadUserTemplates()].some(t => t.id === saved)) return saved;
    return builtInTemplates[0].id;
  });

  const [workingTemplate, setWorkingTemplate] = useState<Template>(() => {
    const found = [...builtInTemplates, ...loadUserTemplates()].find(t => t.id === currentTemplateId);
    return clone(found ?? builtInTemplates[0]);
  });

  const [unsaved, setUnsaved] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string>("");
  const [activeDrag, setActiveDrag] = useState<{ kind: "palette"; type: BlockType } | { kind: "canvas"; id: string } | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  useEffect(() => { saveCurrentTemplateId(currentTemplateId); }, [currentTemplateId]);
  useEffect(() => { saveLastData(data); }, [data]);

  const flashToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2400);
  };

  const switchTemplate = (id: string) => {
    if (unsaved && !confirm("Vous avez des modifications non enregistrées. Changer de modèle les écrasera. Continuer ?")) return;
    const found = allTemplates.find(t => t.id === id);
    if (!found) return;
    setWorkingTemplate(clone(found));
    setCurrentTemplateId(id);
    setSelectedId(null);
    setUnsaved(false);
  };

  const resetTemplate = () => {
    const found = allTemplates.find(t => t.id === currentTemplateId);
    if (!found) return;
    setWorkingTemplate(clone(found));
    setSelectedId(null);
    setUnsaved(false);
    flashToast("Modèle réinitialisé");
  };

  const updateBlock = (id: string, next: Block) => {
    setWorkingTemplate(t => ({ ...t, blocks: t.blocks.map(b => b.id === id ? next : b) }));
    setUnsaved(true);
  };

  const deleteBlock = (id: string) => {
    setWorkingTemplate(t => ({ ...t, blocks: t.blocks.filter(b => b.id !== id) }));
    if (selectedId === id) setSelectedId(null);
    setUnsaved(true);
  };

  const duplicateBlock = (id: string) => {
    setWorkingTemplate(t => {
      const idx = t.blocks.findIndex(b => b.id === id);
      if (idx < 0) return t;
      const copy = clone(t.blocks[idx]);
      copy.id = `${copy.id}-copy-${Date.now().toString(36)}`;
      const next = [...t.blocks];
      next.splice(idx + 1, 0, copy);
      return { ...t, blocks: next };
    });
    setUnsaved(true);
  };

  const handleDragStart = (e: DragStartEvent) => {
    const dataAttr = e.active.data.current as { source?: string; blockType?: BlockType } | undefined;
    if (dataAttr?.source === "palette" && dataAttr.blockType) {
      setActiveDrag({ kind: "palette", type: dataAttr.blockType });
    } else {
      setActiveDrag({ kind: "canvas", id: String(e.active.id) });
    }
  };

  const handleDragEnd = (e: DragEndEvent) => {
    setActiveDrag(null);
    const { active, over } = e;
    if (!over) return;
    const activeData = active.data.current as { source?: string; blockType?: BlockType } | undefined;

    if (activeData?.source === "palette" && activeData.blockType) {
      const newBlock = createDefaultBlock(activeData.blockType);
      setWorkingTemplate(t => {
        const overId = String(over.id);
        if (overId === "canvas-drop") {
          return { ...t, blocks: [...t.blocks, newBlock] };
        }
        const overIdx = t.blocks.findIndex(b => b.id === overId);
        if (overIdx < 0) return { ...t, blocks: [...t.blocks, newBlock] };
        const next = [...t.blocks];
        next.splice(overIdx + 1, 0, newBlock);
        return { ...t, blocks: next };
      });
      setSelectedId(newBlock.id);
      setUnsaved(true);
      return;
    }

    if (active.id !== over.id) {
      setWorkingTemplate(t => {
        const oldIdx = t.blocks.findIndex(b => b.id === active.id);
        const newIdx = t.blocks.findIndex(b => b.id === over.id);
        if (oldIdx < 0 || newIdx < 0) return t;
        return { ...t, blocks: arrayMove(t.blocks, oldIdx, newIdx) };
      });
      setUnsaved(true);
    }
  };

  const handleSaveAsTemplate = () => {
    const name = prompt("Nom du modèle :", workingTemplate.builtIn ? `${workingTemplate.name} (copie)` : workingTemplate.name);
    if (!name) return;
    const id = `user-${Date.now().toString(36)}`;
    const saved: Template = {
      ...clone(workingTemplate),
      id, name, builtIn: false,
      createdAt: new Date().toISOString(),
    };
    const nextUser = [...userTemplates, saved];
    setUserTemplates(nextUser);
    saveUserTemplates(nextUser);
    setCurrentTemplateId(id);
    setWorkingTemplate(clone(saved));
    setUnsaved(false);
    flashToast(`Modèle « ${name} » enregistré`);
  };

  const handleExport = async () => {
    const node = pageRef.current;
    if (!node) return;
    const filename = `${workingTemplate.name.replace(/\s+/g, "_")}.pdf`;
    flashToast("Génération du PDF…");
    try {
      await exportNodeToPdf(node, filename);
      flashToast("PDF téléchargé ✓");
    } catch (err) {
      flashToast(`Erreur export : ${err instanceof Error ? err.message : "inconnue"}`);
    }
  };

  const selectedBlock = workingTemplate.blocks.find(b => b.id === selectedId) ?? null;

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="elcia-root">
        <Toolbar
          templates={allTemplates}
          currentTemplateId={currentTemplateId}
          onSwitch={switchTemplate}
          onSaveAsTemplate={handleSaveAsTemplate}
          onResetTemplate={resetTemplate}
          onExport={handleExport}
          unsaved={unsaved}
          marginMm={workingTemplate.page.margin}
          onMarginChange={(mm) => {
            setWorkingTemplate(t => ({ ...t, page: { ...t.page, margin: mm } }));
            setUnsaved(true);
          }}
        />
        <div className="elcia-cols">
          <div className="elcia-left">
            <div style={{ flex: 1, overflowY: "auto", borderBottom: "1px solid #e4e2dd" }}>
              <BlockPalette />
            </div>
            <div style={{ height: "45%", minHeight: 200, display: "flex", flexDirection: "column" }}>
              <DataPanel data={data} onChange={setData} />
            </div>
          </div>

          <div className="elcia-center">
            <Canvas
              ref={pageRef}
              template={workingTemplate}
              data={data}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onDelete={deleteBlock}
              onDuplicate={duplicateBlock}
            />
          </div>

          <div className="elcia-right">
            <PropertiesPanel
              block={selectedBlock}
              data={data}
              onChange={(next) => updateBlock(next.id, next)}
            />
          </div>
        </div>
      </div>

      <DragOverlay>
        {activeDrag?.kind === "palette" && (
          <div style={{
            background: "#fff", border: "1px solid #2A6FDB", padding: "8px 12px",
            borderRadius: 8, fontSize: 12, fontWeight: 600, color: "#2A6FDB",
            boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
          }}>
            + {blockTypeMeta[activeDrag.type].label}
          </div>
        )}
        {activeDrag?.kind === "canvas" && (() => {
          const b = workingTemplate.blocks.find(x => x.id === activeDrag.id);
          if (!b) return null;
          return (
            <div style={{ background: "#fff", padding: 8, opacity: 0.85, border: "1px solid #2A6FDB", borderRadius: 6, boxShadow: "0 8px 24px rgba(0,0,0,0.18)", maxWidth: 600 }}>
              <BlockRenderer block={b} data={data} />
            </div>
          );
        })()}
      </DragOverlay>

      {toast && <div className="elcia-toast">{toast}</div>}
    </DndContext>
  );
}
