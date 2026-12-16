import { DIRECTION_NAMES, getThemeState } from "@di/tokens";
import { Field, Select, SelectOption } from "@di/ui";
import { useEffect, useState } from "react";
import { humanize } from "../data.ts";
import { storyLabel, storyNames } from "../preview.tsx";

const WIDTHS = { full: "Full width", "768": "Tablet, 768", "390": "Phone, 390" };

/** Live examples in an iframe, so width, theme and overlays behave as they would in a real page. */
export function Playground({ id, height = 320 }: { id: string; height?: number }) {
  const [stories, setStories] = useState<string[]>([]);
  const [story, setStory] = useState("");
  const [direction, setDirection] = useState<string>(() => getThemeState().direction);
  const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"));
  const [width, setWidth] = useState("full");
  useEffect(() => {
    let current = true;
    void storyNames(id).then((names) => {
      if (!current) return;
      setStories(names);
      setStory(names.find((n) => /^(AllStates|Default)$/.test(n)) ?? names[0] ?? "");
    });
    return () => { current = false; };
  }, [id]);
  if (!story) return <div style={{ height }} aria-hidden />;

  const selects = [
    { label: "Example", value: story, set: setStory, options: stories.map((s) => [s, storyLabel(s)] as const) },
    { label: "Direction", value: direction, set: setDirection, options: DIRECTION_NAMES.map((d) => [d, humanize(d)] as const) },
    { label: "Theme", value: theme, set: setTheme, options: [["light", "Light"], ["dark", "Dark"]] as const },
    { label: "Width", value: width, set: setWidth, options: Object.entries(WIDTHS).toSorted(([a]) => (a === "full" ? -1 : 1)) },
  ];
  return (
    <section aria-label="Playground" className="mb-6 overflow-hidden rounded-card border border-subtle">
      <div className="grid grid-cols-2 gap-3 border-b border-subtle bg-surface p-3 sm:grid-cols-4">
        {selects.map((s) => (
          <Field key={s.label} label={s.label}>
            <Select size="sm" value={s.value} onValueChange={s.set}>{s.options.map(([value, label]) => <SelectOption key={value} value={value} label={label} />)}</Select>
          </Field>
        ))}
      </div>
      <div className="overflow-x-auto bg-sunken">
        <iframe
          title={`${humanize(id)}, ${storyLabel(story)}`}
          src={`/preview?${new URLSearchParams({ id, story, direction, theme }).toString()}`}
          className="mx-auto block max-w-none"
          style={{ width: width === "full" ? "100%" : `${width}px`, height }}
        />
      </div>
    </section>
  );
}
