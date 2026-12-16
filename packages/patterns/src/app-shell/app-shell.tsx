import { cn, Drawer, DrawerBody, DrawerContent, IconButton, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@di/ui";
import { Menu, PanelLeft } from "lucide-react";
import { useState, type ComponentType, type ReactNode } from "react";

export interface NavItem { label: string; href: string; icon: ReactNode; count?: number }
export interface NavGroup { label?: string; items: NavItem[] }
export interface ShellLinkProps { href: string; className: string; children: ReactNode; onClick?: () => void; "aria-current"?: "page" | undefined }

export interface AppShellProps {
  /** Product or workspace name. Stays readable when the rail is expanded; `brandMark` stands in when collapsed. */
  brand: ReactNode;
  brandMark: ReactNode;
  nav: NavGroup[];
  /** Path of the active item. A parent stays active for its child pages. */
  currentPath: string;
  /** Your router's link. Defaults to a plain anchor. */
  linkComponent?: ComponentType<ShellLinkProps>;
  sidebarFooter?: ReactNode;
  /** Left side of the top bar: a title or breadcrumb. */
  heading: ReactNode;
  actions?: ReactNode;
  /** Key for remembering the collapsed state. */
  storageKey?: string;
  children: ReactNode;
}

const Anchor: ComponentType<ShellLinkProps> = ({ children, ...props }) => <a {...props}>{children}</a>;
const isActive = (href: string, path: string) => path === href || (href !== "/" && path.startsWith(`${href}/`));

function readCollapsed(key: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const stored = localStorage.getItem(key);
    if (stored !== null) return stored === "1";
  } catch {
    // Storage blocked: fall through to the viewport default.
  }
  return matchMedia("(max-width: 1023.98px)").matches;
}

function Nav({ groups, currentPath, collapsed, link: Link, onNavigate }: {
  groups: NavGroup[]; currentPath: string; collapsed: boolean; link: ComponentType<ShellLinkProps>; onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Main" className="flex flex-col gap-5">
      {groups.map((group, index) => (
        <div key={group.label ?? index}>
          {group.label && <p className={cn("px-2 pb-1 text-caption text-muted", collapsed && "sr-only")}>{group.label}</p>}
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const active = isActive(item.href, currentPath);
              const link = (
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  {...(onNavigate ? { onClick: onNavigate } : {})}
                  className={cn(
                    "focus-ring transition-state flex h-control-md items-center gap-2.5 rounded-item px-2 text-body text-secondary hover:bg-hover hover:text-primary [&_svg]:size-4 [&_svg]:shrink-0",
                    active && "bg-selected font-medium text-primary",
                    collapsed && "justify-center",
                  )}
                >
                  {item.icon}
                  <span className={cn("truncate", collapsed && "sr-only")}>{item.label}</span>
                  {item.count !== undefined && !collapsed && <span className="ml-auto text-caption tabular-nums text-muted">{item.count}</span>}
                </Link>
              );
              return (
                <li key={item.href}>
                  {collapsed ? (
                    <Tooltip>
                      <TooltipTrigger asChild><span className="block">{link}</span></TooltipTrigger>
                      <TooltipContent side="right">{item.label}</TooltipContent>
                    </Tooltip>
                  ) : link}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function AppShell({
  brand, brandMark, nav, currentPath, linkComponent = Anchor, sidebarFooter, heading, actions, storageKey = "di-sidebar", children,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(() => readCollapsed(storageKey));
  const [menuOpen, setMenuOpen] = useState(false);

  const toggle = () => {
    const next = !collapsed;
    setCollapsed(next);
    try {
      localStorage.setItem(storageKey, next ? "1" : "0");
    } catch {
      // Not remembered; the toggle still works for this visit.
    }
  };

  return (
    <TooltipProvider>
      <a href="#main" className="focus-ring sr-only z-60 rounded-control bg-elevated px-3 py-2 text-body focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <div className="flex min-h-dvh bg-canvas">
        <aside className={cn("sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-subtle md:flex", collapsed ? "w-14" : "w-60")}>
          <div className={cn("flex h-14 items-center", collapsed ? "justify-center" : "px-4")}>{collapsed ? brandMark : brand}</div>
          <div className={cn("min-h-0 flex-1 overflow-y-auto py-2", collapsed ? "px-2" : "px-2.5")}>
            <Nav groups={nav} currentPath={currentPath} collapsed={collapsed} link={linkComponent} />
          </div>
          {sidebarFooter && !collapsed && <div className="border-t border-subtle p-2.5">{sidebarFooter}</div>}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-subtle bg-canvas px-4">
            <IconButton label="Open navigation" size="sm" className="-ml-1.5 md:hidden" onClick={() => setMenuOpen(true)}><Menu aria-hidden /></IconButton>
            <IconButton label={collapsed ? "Expand sidebar" : "Collapse sidebar"} size="sm" className="-ml-1.5 hidden md:inline-flex" onClick={toggle}><PanelLeft aria-hidden /></IconButton>
            <div className="min-w-0 flex-1 truncate text-body font-medium">{heading}</div>
            {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
          </header>
          <main id="main" tabIndex={-1} className="min-w-0 flex-1 focus:outline-transparent">{children}</main>
        </div>
      </div>

      <Drawer open={menuOpen} onOpenChange={setMenuOpen}>
        <DrawerContent title="Navigation" side="left" bottomOnMobile={false} className="w-72">
          <DrawerBody className="px-3">
            <Nav groups={nav} currentPath={currentPath} collapsed={false} link={linkComponent} onNavigate={() => setMenuOpen(false)} />
            {sidebarFooter && <div className="mt-5 border-t border-subtle pt-4">{sidebarFooter}</div>}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </TooltipProvider>
  );
}
