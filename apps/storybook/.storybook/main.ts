import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  stories: [
    "../../../packages/ui/src/**/*.stories.tsx",
    "../../../packages/patterns/src/**/*.stories.tsx",
    // Takes from the prototype skill load in development only: the static build feeds the visual tests.
    ...(process.env.NODE_ENV === "production" ? [] : ["../prototypes/**/*.stories.tsx"]),
  ],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: "@storybook/react-vite",
  core: { disableTelemetry: true },
  // react-docgen parses with Babel. The -typescript variant needs a compiler API that TypeScript 7 does not have.
  typescript: { reactDocgen: "react-docgen" },
  viteFinal: (base) => mergeConfig(base, { plugins: [tailwindcss()] }),
};
export default config;
