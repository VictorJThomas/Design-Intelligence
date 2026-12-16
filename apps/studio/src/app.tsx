import { AppShell, type NavGroup, type ShellLinkProps } from "@di/patterns";
import { Blocks, BookOpenText, Compass, Component, Images, Palette } from "lucide-react";
import { lazy, Suspense, useEffect, useRef } from "react";
import { Link, Route, Routes, useLocation } from "react-router";
import { manifest } from "./data.ts";
import { GlobalSearch } from "./parts/global-search.tsx";
import { ThemeMenu } from "./parts/theme-menu.tsx";
import { ReferencesPage } from "./pages/references.tsx";

const ReferencePage = lazy(() => import("./pages/reference.tsx"));
const DirectionsPage = lazy(() => import("./pages/directions.tsx"));
const ContractsPage = lazy(() => import("./pages/contracts.tsx"));
const KnowledgePage = lazy(() => import("./pages/knowledge.tsx"));
const TokensPage = lazy(() => import("./pages/tokens.tsx"));
const StartPage = lazy(() => import("./pages/start.tsx"));

const nav: NavGroup[] = [
  { items: [{ label: "Start", href: "/", icon: <Compass aria-hidden /> }, { label: "References", href: "/references", icon: <Images aria-hidden />, count: manifest.references.length }, { label: "Directions", href: "/directions", icon: <Palette aria-hidden />, count: manifest.directions.length }] },
  { label: "Build with", items: [{ label: "Components", href: "/components", icon: <Component aria-hidden />, count: manifest.components.length }, { label: "Patterns", href: "/patterns", icon: <Blocks aria-hidden />, count: manifest.patterns.length }, { label: "Tokens", href: "/tokens", icon: <Palette aria-hidden /> }] },
  { label: "Learn", items: [{ label: "Knowledge", href: "/knowledge", icon: <BookOpenText aria-hidden />, count: manifest.knowledge.length }] },
];
const RouterLink = ({ href, ...props }: ShellLinkProps) => <Link to={href} {...props} />;

export function App() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const section = nav.flatMap((g) => g.items).find((i) => i.href !== "/" && pathname.startsWith(i.href))?.label ?? "Start";

  useEffect(() => {
    document.title = section === "Start" ? "Design Intelligence" : `${section} · Design Intelligence`;
    // After client navigation, move to the top and tell assistive tech where it is.
    if (!first.current) {
      window.scrollTo(0, 0);
      document.getElementById("main")?.focus({ preventScroll: true });
    }
    first.current = false;
  }, [pathname, section]);

  return (
    <AppShell
      brand={<span className="text-body font-semibold">Design Intelligence</span>}
      brandMark={<span className="text-body font-semibold">DI</span>}
      nav={nav}
      currentPath={pathname}
      linkComponent={RouterLink}
      heading={section}
      actions={<><GlobalSearch /><ThemeMenu /></>}
    >
      <Suspense fallback={<p role="status" className="p-6 text-muted">Loading</p>}>
        <Routes>
          <Route path="/" element={<StartPage />} />
          <Route path="/references" element={<ReferencesPage />} />
          <Route path="/references/:id" element={<ReferencePage />} />
          <Route path="/directions/:id?" element={<DirectionsPage />} />
          <Route path="/components/:id?" element={<ContractsPage key="components" kind="components" />} />
          <Route path="/patterns/:id?" element={<ContractsPage key="patterns" kind="patterns" />} />
          <Route path="/tokens" element={<TokensPage />} />
          <Route path="/knowledge/:id?" element={<KnowledgePage />} />
          <Route path="*" element={<div className="p-6"><h1 className="text-section">Page not found</h1><p className="mt-2 text-secondary">This address does not match anything in the library. <Link className="text-accent underline" to="/references">Browse references</Link></p></div>} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}
