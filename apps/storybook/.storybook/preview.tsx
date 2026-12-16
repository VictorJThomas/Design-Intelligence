import type { Preview } from "@storybook/react-vite";
import { DIRECTION_NAMES } from "@di/tokens";
import { useLayoutEffect } from "react";
import "./preview.css";

const toolbar = (title: string, items: readonly string[]) => ({ toolbar: { title, items: [...items], dynamicTitle: true } });

const preview: Preview = {
  globalTypes: {
    direction: toolbar("Direction", DIRECTION_NAMES),
    theme: toolbar("Theme", ["light", "dark"]),
    contrast: toolbar("Contrast", ["normal", "high"]),
  },
  initialGlobals: { direction: "quiet", theme: "light", contrast: "normal" },
  parameters: { layout: "padded", a11y: { test: "error" }, backgrounds: { disabled: true } },
  decorators: [
    (Story, { globals }) => {
      // Set on the root, not a wrapper, so portalled overlays are themed too.
      useLayoutEffect(() => {
        const { dataset } = document.documentElement;
        dataset.direction = String(globals.direction);
        dataset.theme = String(globals.theme);
        if (globals.contrast === "high") dataset.contrast = "high";
        else delete dataset.contrast;
      }, [globals.direction, globals.theme, globals.contrast]);
      return <Story />;
    },
  ],
};
export default preview;
