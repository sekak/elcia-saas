export type PathSuggestion = {
  path: string;
  preview: string;
  isArray?: boolean;
};

const MAX_DEPTH = 6;
const MAX_SUGGESTIONS = 200;

export function collectPaths(data: unknown): PathSuggestion[] {
  const out: PathSuggestion[] = [];
  walk(data, "", 0, out);
  return out.slice(0, MAX_SUGGESTIONS);
}

function walk(node: unknown, prefix: string, depth: number, out: PathSuggestion[]): void {
  if (depth > MAX_DEPTH) return;
  if (node == null) return;
  if (Array.isArray(node)) {
    if (prefix) out.push({ path: prefix, preview: `array (${node.length})`, isArray: true });
    if (node.length > 0) walk(node[0], prefix ? `${prefix}.0` : "0", depth + 1, out);
    return;
  }
  if (typeof node === "object") {
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
      const next = prefix ? `${prefix}.${k}` : k;
      if (v == null) {
        out.push({ path: next, preview: "null" });
      } else if (typeof v === "object") {
        walk(v, next, depth + 1, out);
      } else {
        const preview = String(v);
        out.push({ path: next, preview: preview.length > 40 ? preview.slice(0, 37) + "..." : preview });
      }
    }
  }
}
