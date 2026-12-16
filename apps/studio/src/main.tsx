import { watchSystemTheme } from "@di/tokens";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./app.tsx";
import { loadPreview } from "./preview.tsx";
import "./styles.css";

const root = createRoot(document.getElementById("root")!);
if (location.pathname === "/preview") void loadPreview(location.search).then((story) => root.render(story));
else {
  watchSystemTheme();
  root.render(
    <StrictMode>
      <BrowserRouter><App /></BrowserRouter>
    </StrictMode>,
  );
}
