import type { DocData, Template } from "../types";

const TEMPLATES_KEY = "elcia.templates";
const CURRENT_TEMPLATE_KEY = "elcia.currentTemplateId";
const LAST_DATA_KEY = "elcia.lastData";

export function loadUserTemplates(): Template[] {
  try {
    const raw = localStorage.getItem(TEMPLATES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Template[];
  } catch {
    return [];
  }
}

export function saveUserTemplates(templates: Template[]): void {
  localStorage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
}

export function loadCurrentTemplateId(): string | null {
  return localStorage.getItem(CURRENT_TEMPLATE_KEY);
}

export function saveCurrentTemplateId(id: string): void {
  localStorage.setItem(CURRENT_TEMPLATE_KEY, id);
}

export function loadLastData(): DocData | null {
  try {
    const raw = localStorage.getItem(LAST_DATA_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DocData;
  } catch {
    return null;
  }
}

export function saveLastData(data: DocData): void {
  localStorage.setItem(LAST_DATA_KEY, JSON.stringify(data));
}
