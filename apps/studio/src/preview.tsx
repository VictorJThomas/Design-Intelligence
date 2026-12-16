/**
 * Renders one story alone, for the playground iframe. The stories are the single source of examples:
 * Storybook, the visual tests and this page all show the same ones.
 */
import { StrictMode, type ComponentType } from "react";

type StoryModule = { default: { component?: ComponentType; args?: object } } & Record<string, unknown>;
interface StoryExport { render?: ComponentType; args?: object }

const modules = {
  ...import.meta.glob<StoryModule>("../../../packages/ui/src/*/*.stories.tsx"),
  ...import.meta.glob<StoryModule>("../../../packages/patterns/src/*/*.stories.tsx"),
};
const loaderFor = (id: string) => Object.entries(modules).find(([path]) => path.endsWith(`/${id}/${id}.stories.tsx`))?.[1];

/** "WithLeadingIcon" becomes "With leading icon". */
export const storyLabel = (name: string) => {
  const text = name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
};
export async function storyNames(id: string): Promise<string[]> {
  const module = await loaderFor(id)?.();
  return module ? Object.keys(module).filter((k) => k !== "default") : [];
}

/** Returns the element for the story named in the query string. */
export async function loadPreview(search: string) {
  const params = new URLSearchParams(search);
  const id = params.get("id") ?? "";
  const name = params.get("story") ?? "";
  // Set directly: the stored preference belongs to the studio around this frame.
  Object.assign(document.documentElement.dataset, { direction: params.get("direction") ?? "quiet", theme: params.get("theme") ?? "light" });
  document.title = `${id}: ${storyLabel(name)}`;
  const module = await loaderFor(id)?.();
  const story = module?.[name] as StoryExport | undefined;
  const Render = story?.render ?? module?.default.component;
  const fullBleed = id === "app-shell" || id === "landing-page";
  return (
    <StrictMode>
      <main className={fullBleed ? undefined : "p-4"}>
        {Render ? <Render {...{ ...module?.default.args, ...story?.args }} /> : <p>No such example.</p>}
      </main>
    </StrictMode>
  );
}
