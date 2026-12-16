import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@di/ui";
import type { ReactNode } from "react";
import { CallToAction, FeatureRow, Hero, Quote, Section, SiteFooter, SiteHeader } from "./landing-page.tsx";

const meta = { title: "Patterns/Landing page", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** Stand-in for real photography or product capture. Replace with an image or video. */
const Slot = ({ children }: { children: ReactNode }) => (
  <div className="grid size-full min-h-48 place-items-center p-6 text-center text-label text-muted">{children}</div>
);

// Invented product, for demonstration only.
const header = (
  <SiteHeader
    brand="Fernhill"
    nav={[{ label: "Product", href: "#product" }, { label: "Pricing", href: "#pricing" }, { label: "Journal", href: "#journal" }]}
    actions={<><Button variant="ghost">Sign in</Button><Button variant="primary">Start a trial</Button></>}
  />
);
const footer = (
  <SiteFooter
    brand="Fernhill"
    groups={[
      { label: "Product", links: [{ label: "Planner", href: "#" }, { label: "Templates", href: "#" }] },
      { label: "Company", links: [{ label: "About", href: "#" }, { label: "Journal", href: "#" }] },
      { label: "Help", links: [{ label: "Guides", href: "#" }, { label: "Contact", href: "#" }] },
    ]}
    legal="Fernhill is a made-up product used to demonstrate this page. © 2026."
  />
);
const hero = (
  <Hero
    title="Plan the garden you will actually keep"
    description="Fernhill turns your soil, light and calendar into a planting plan you can follow one weekend at a time."
    actions={<><Button variant="primary" size="lg">Start your plan</Button><Button size="lg">See a sample</Button></>}
    media={<Slot>Product capture: the weekly planting view</Slot>}
  />
);

export const FullPage: Story = {
  render: () => (
    <>
      {header}
      <main>
        {hero}
        <Section id="product" title="Built around the weekend" description="Most garden plans fail in week three. Fernhill keeps the next small job in front of you.">
          <div className="flex flex-col gap-section">
            <FeatureRow title="A plan that reads your yard" description="Describe the beds you have. The planner suggests crops for each one and shows when they overlap." media={<Slot>Photo: raised beds in morning light</Slot>}>
              <a href="#sources" className="focus-ring w-fit rounded-item text-body text-accent underline">How suggestions work</a>
            </FeatureRow>
            <FeatureRow reverse title="Reminders that wait for the weather" description="Sowing moves by itself when a frost is forecast, and tells you why." media={<Slot>Product capture: a rescheduled task</Slot>} />
          </div>
        </Section>
        <Section tone="sunken">
          <Quote attribution="Amara, test gardener" byline="invented for this demo">The first season I did not lose a single tray to a forgotten watering.</Quote>
        </Section>
        <CallToAction
          title="Start with one bed"
          description="Free for a single bed, with no card needed."
          actions={<Button variant="primary" size="lg">Start your plan</Button>}
        />
      </main>
      {footer}
    </>
  ),
};
export const HeroOnly: Story = { render: () => <>{header}<main>{hero}</main></> };
export const FeatureRows: Story = {
  render: () => (
    <Section title="Two features, given room">
      <FeatureRow title="A plan that reads your yard" description="Describe the beds you have and the planner does the rest." media={<Slot>Photo</Slot>} />
      <FeatureRow reverse title="Reminders that wait for the weather" description="Sowing moves by itself when a frost is forecast." media={<Slot>Capture</Slot>} />
    </Section>
  ),
};
export const InverseSection: Story = { render: () => <Section tone="inverse" title="One quiet idea" description="Sections can flip to the inverse surface for pace." /> };
export const QuoteOnly: Story = { render: () => <Section tone="sunken"><Quote attribution="Amara, test gardener" byline="invented for this demo">I stopped guessing what to plant next.</Quote></Section> };
export const CallToActionOnly: Story = { render: () => <CallToAction title="Start with one bed" description="Free for a single bed." actions={<Button variant="primary" size="lg">Start your plan</Button>} /> };
export const FooterOnly: Story = { render: () => footer };
