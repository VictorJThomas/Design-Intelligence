import { Button, CommandPalette, useCommandPalette, type SemanticAction } from "@di/ui";
import { Search } from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router";
import { humanize, manifest } from "../data.ts";

export function GlobalSearch() {
  const palette = useCommandPalette();
  const navigate = useNavigate();
  const actions = useMemo<SemanticAction[]>(() => {
    const entry = (group: string, base: string) => (x: { id: string; label: string; keywords: string[] }): SemanticAction => ({ ...x, id: `${base}/${x.id}`, group, run: () => void navigate(`${base}/${x.id}`) });
    return [
      ...manifest.directions.map((d) => ({ id: d.id, label: d.name, keywords: d.useCases })).map(entry("Directions", "/directions")),
      ...manifest.components.map((c) => ({ id: c.id, label: humanize(c.id), keywords: c.patterns })).map(entry("Components", "/components")),
      ...manifest.patterns.map((p) => ({ id: p.id, label: humanize(p.id), keywords: [p.pattern] })).map(entry("Patterns", "/patterns")),
      ...manifest.references.map((r) => ({ id: r.id, label: r.name, keywords: [r.source, ...r.tags, ...r.patterns] })).map(entry("References", "/references")),
      ...manifest.knowledge.map((k) => ({ id: k.id, label: k.title, keywords: k.patterns })).map(entry("Knowledge", "/knowledge")),
    ];
  }, [navigate]);
  return (
    <>
      <Button size="sm" icon={<Search aria-hidden />} aria-keyshortcuts="Control+K Meta+K" onClick={() => palette.onOpenChange(true)}>
        <span className="max-sm:sr-only">Search</span>
        <kbd aria-hidden className="font-mono text-caption text-muted max-sm:hidden">Ctrl K</kbd>
      </Button>
      <CommandPalette {...palette} actions={actions} label="Search the library" placeholder="Search references, components, knowledge" />
    </>
  );
}
