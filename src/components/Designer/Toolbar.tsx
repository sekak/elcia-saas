import type { Template } from "../../types";

type Props = {
  templates: Template[];
  currentTemplateId: string;
  onSwitch: (id: string) => void;
  onSaveAsTemplate: () => void;
  onResetTemplate: () => void;
  onExport: () => void;
  unsaved: boolean;
  marginMm: number;
  onMarginChange: (mm: number) => void;
};

const btn: React.CSSProperties = {
  padding: "7px 14px", border: "1px solid #ddd", borderRadius: 7,
  background: "#fff", cursor: "pointer", fontSize: 12, color: "#333",
  display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit",
};

const btnPrimary: React.CSSProperties = {
  ...btn, background: "#2A6FDB", color: "#fff", border: "1px solid #2A6FDB",
};

export function Toolbar({ templates, currentTemplateId, onSwitch, onSaveAsTemplate, onResetTemplate, onExport, unsaved, marginMm, onMarginChange }: Props) {
  return (
    <div style={{
      padding: "10px 16px", borderBottom: "1px solid #e8e8e4",
      display: "flex", alignItems: "center", gap: 10, background: "#fff",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: 7, background: "#2A6FDB", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>E</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", lineHeight: 1 }}>Elcia</div>
          <div style={{ fontSize: 10, color: "#999", marginTop: 1 }}>Document Designer</div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 11, color: "#999", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>Modèle</span>
        <select
          value={currentTemplateId}
          onChange={e => onSwitch(e.target.value)}
          style={{ ...btn, paddingRight: 24, fontFamily: "inherit", minWidth: 200 }}
        >
          <optgroup label="Modèles intégrés">
            {templates.filter(t => t.builtIn).map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </optgroup>
          {templates.some(t => !t.builtIn) && (
            <optgroup label="Mes modèles">
              {templates.filter(t => !t.builtIn).map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </optgroup>
          )}
        </select>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: 8 }} title="Marge de la page (utilisée à l'écran ET dans le PDF exporté)">
        <span style={{ fontSize: 11, color: "#999", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>Marge</span>
        <input
          type="number"
          value={marginMm}
          min={0}
          max={40}
          onChange={e => onMarginChange(Math.max(0, Math.min(40, Number(e.target.value) || 0)))}
          style={{ ...btn, padding: "6px 8px", width: 64, textAlign: "right" }}
        />
        <span style={{ fontSize: 11, color: "#999" }}>mm</span>
      </div>

      <div style={{ flex: 1 }} />

      {unsaved && <span style={{ fontSize: 11, color: "#e89c2a" }}>● Modifications non enregistrées</span>}

      <button onClick={onResetTemplate} style={btn} title="Recharger le modèle d'origine">
        ↺ Réinitialiser
      </button>
      <button onClick={onSaveAsTemplate} style={btn}>
        💾 Enregistrer comme modèle
      </button>
      <button onClick={onExport} style={btnPrimary}>
        ⤓ Export PDF
      </button>
    </div>
  );
}
