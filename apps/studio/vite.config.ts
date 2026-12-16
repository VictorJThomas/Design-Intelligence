import { createReadStream, existsSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { themeScript } from "@di/tokens";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const captures = fileURLToPath(new URL("../../references/captures", import.meta.url));

/** Sets the theme before first paint, so dark-mode users never see a white frame. */
const themePlugin: Plugin = {
  name: "di-theme",
  transformIndexHtml: () => [{ tag: "script", children: themeScript(), injectTo: "head-prepend" }],
};

/**
 * Private captures exist only on the local dev server and only on request. There is deliberately
 * no build-time counterpart: a production bundle has no way to include them.
 */
const privateCaptures: Plugin = {
  name: "di-private-captures",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use("/captures", (req, res, next) => {
      const file = resolve(captures, `.${decodeURIComponent((req.url ?? "").split("?")[0]!)}`);
      if (!file.startsWith(captures + sep) || !file.endsWith(".png") || !existsSync(file)) return next();
      res.setHeader("Content-Type", "image/png");
      createReadStream(file).pipe(res);
    });
  },
};

export default defineConfig(({ command, mode }) => {
  const showCaptures = command === "serve" && mode === "private";
  return {
    plugins: [react(), tailwindcss(), themePlugin, ...(showCaptures ? [privateCaptures] : [])],
    define: { __SHOW_CAPTURES__: JSON.stringify(showCaptures) },
    build: { chunkSizeWarningLimit: 1500 },
  };
});
