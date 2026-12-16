import { Button, Drawer, DrawerBody, DrawerContent, DrawerTrigger, cn } from "@di/ui";
import { Menu } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

/** Width and side padding shared by every section, so edges line up down the page. */
const frame = "mx-auto w-full max-w-6xl px-gutter";

export interface SiteLink { label: string; href: string }

export interface SiteHeaderProps {
  brand: ReactNode;
  nav: SiteLink[];
  /** Buttons at the end, for example sign in and the main call to action. */
  actions?: ReactNode;
}

export function SiteHeader({ brand, nav, actions }: SiteHeaderProps) {
  const links = (className: string) => (
    <ul className={className}>
      {nav.map((link) => (
        <li key={link.label}>
          <a href={link.href} className="focus-ring transition-state rounded-item px-2 py-1.5 text-body text-secondary hover:text-primary">{link.label}</a>
        </li>
      ))}
    </ul>
  );
  return (
    <header className="border-b border-subtle bg-canvas">
      <div className={cn(frame, "flex h-16 items-center gap-6")}>
        <div className="font-display text-title text-primary">{brand}</div>
        <nav aria-label="Main" className="hidden flex-1 md:block">{links("flex items-center gap-1")}</nav>
        <div className="ms-auto hidden items-center gap-2 md:flex">{actions}</div>
        <Drawer>
          <DrawerTrigger asChild>
            <Button className="ms-auto md:hidden" icon={<Menu aria-hidden />}>Menu</Button>
          </DrawerTrigger>
          <DrawerContent title="Menu" side="right" bottomOnMobile={false}>
            <DrawerBody>
              <nav aria-label="Main, small screens">{links("flex flex-col gap-1")}</nav>
              {actions && <div className="mt-6 flex flex-col gap-2">{actions}</div>}
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  );
}

/** A frame that crops whatever you pass (an image, a video, a live product view) to a consistent shape. */
export function Media({ className, children, ...props }: ComponentProps<"div">) {
  return <div className={cn("overflow-hidden rounded-card border border-subtle bg-sunken [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover", className)} {...props}>{children}</div>;
}

export interface HeroProps {
  title: ReactNode;
  description?: ReactNode;
  /** One primary action, optionally one secondary. */
  actions?: ReactNode;
  /** Real product imagery or video. Wide media sits below the text. */
  media?: ReactNode;
}

export function Hero({ title, description, actions, media }: HeroProps) {
  return (
    <section className="bg-canvas py-section">
      <div className={cn(frame, "flex flex-col gap-8")}>
        <h1 className="max-w-[18ch] font-display text-hero text-primary">{title}</h1>
        {description && <p className="max-w-[48ch] text-reading text-secondary">{description}</p>}
        {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
        {media && <Media className="mt-4 aspect-[16/9]">{media}</Media>}
      </div>
    </section>
  );
}

export interface SectionProps extends Omit<ComponentProps<"section">, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  tone?: "canvas" | "sunken" | "inverse";
}

const tones = { canvas: "bg-canvas text-primary", sunken: "bg-sunken text-primary", inverse: "bg-inverse text-inverse" } as const;

export function Section({ title, description, tone = "canvas", className, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-section", tones[tone], className)} {...props}>
      <div className={cn(frame, "flex flex-col gap-12")}>
        {(title || description) && (
          <div className="flex max-w-[44ch] flex-col gap-3">
            {title && <h2 className="font-display text-section">{title}</h2>}
            {description && <p className={cn("text-reading", tone === "inverse" ? "text-inverse" : "text-secondary")}>{description}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export interface FeatureRowProps {
  title: ReactNode;
  description: ReactNode;
  media: ReactNode;
  /** Puts the media first. Alternate it down the page for rhythm. */
  reverse?: boolean;
  /** A link or short list under the description. */
  children?: ReactNode;
}

/** One feature given room: text beside real media, never a row of equal cards. */
export function FeatureRow({ title, description, media, reverse = false, children }: FeatureRowProps) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <div className={cn("flex flex-col gap-4", reverse && "md:order-2")}>
        <h3 className="font-display text-heading text-primary">{title}</h3>
        <p className="text-reading text-secondary">{description}</p>
        {children}
      </div>
      <Media className="aspect-[4/3]">{media}</Media>
    </article>
  );
}

export interface QuoteProps {
  children: ReactNode;
  /** Who said it. Use real, attributable words only: never invent a customer. */
  attribution: ReactNode;
  byline?: ReactNode;
}

export function Quote({ children, attribution, byline }: QuoteProps) {
  return (
    <figure className="max-w-3xl">
      <blockquote className="font-display text-section text-primary">{children}</blockquote>
      <figcaption className="mt-6 text-body text-secondary">
        <span className="font-medium text-primary">{attribution}</span>
        {byline && <>{", "}{byline}</>}
      </figcaption>
    </figure>
  );
}

export interface CallToActionProps {
  title: ReactNode;
  description?: ReactNode;
  actions: ReactNode;
}

export function CallToAction({ title, description, actions }: CallToActionProps) {
  return (
    <section className="bg-brand-feature py-section text-brand-on-feature">
      <div className={cn(frame, "flex flex-col gap-6")}>
        <h2 className="max-w-[20ch] font-display text-display">{title}</h2>
        {description && <p className="max-w-[44ch] text-reading">{description}</p>}
        <div className="flex flex-wrap items-center gap-3">{actions}</div>
      </div>
    </section>
  );
}

export interface SiteFooterProps {
  brand: ReactNode;
  groups: { label: string; links: SiteLink[] }[];
  legal: ReactNode;
}

export function SiteFooter({ brand, groups, legal }: SiteFooterProps) {
  return (
    <footer className="border-t border-subtle bg-canvas py-section">
      <div className={cn(frame, "flex flex-col gap-12")}>
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="font-display text-heading text-primary">{brand}</div>
          {groups.map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <h2 className="text-label font-medium text-primary">{group.label}</h2>
              <ul className="mt-3 flex flex-col gap-1.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="focus-ring transition-state rounded-item text-body text-secondary hover:text-primary">{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="text-label text-muted">{legal}</p>
      </div>
    </footer>
  );
}
