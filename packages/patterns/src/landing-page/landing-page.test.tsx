import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expectAccessible } from "../../../ui/test/axe.ts";
import { CallToAction, FeatureRow, Hero, Quote, Section, SiteFooter, SiteHeader } from "./landing-page.tsx";

const page = (
  <>
    <SiteHeader brand="Fernhill" nav={[{ label: "Product", href: "#product" }, { label: "Pricing", href: "#pricing" }]} actions={<a href="/start">Start a trial</a>} />
    <main>
      <Hero title="Plan the garden you will keep" description="A planting plan, one weekend at a time." actions={<a href="/start">Start</a>} media={<img alt="Weekly planting view" src="/x.png" />} />
      <Section id="product" title="Built around the weekend">
        <FeatureRow title="Reads your yard" description="Describe your beds." media={<img alt="Raised beds" src="/y.png" />} />
        <FeatureRow reverse title="Waits for weather" description="Sowing moves on frost." media={<img alt="Rescheduled task" src="/z.png" />} />
      </Section>
      <Section><Quote attribution="Amara" byline="invented demo gardener">It never forgot a tray.</Quote></Section>
      <CallToAction title="Start with one bed" actions={<a href="/start">Start</a>} />
    </main>
    <SiteFooter brand="Fernhill" groups={[{ label: "Company", links: [{ label: "About", href: "/about" }] }]} legal="Made-up product." />
  </>
);

describe("Landing page parts", () => {
  it("has banner, main and contentinfo landmarks and one h1", () => {
    render(page);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Plan the garden you will keep");
  });

  it("renders media slots and keeps heading levels in order", () => {
    render(page);
    expect(screen.getByRole("img", { name: "Weekly planting view" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Rescheduled task" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
  });

  it("presents a quote as a figure with its attribution", () => {
    render(page);
    const figure = screen.getByRole("figure");
    expect(within(figure).getByText("It never forgot a tray.")).toBeInTheDocument();
    expect(within(figure).getByText("Amara")).toBeInTheDocument();
  });

  it("offers the main navigation in a drawer on small screens", async () => {
    render(page);
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    const dialog = await screen.findByRole("dialog", { name: "Menu" });
    expect(within(dialog).getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "#pricing");
  });

  it("has no structural accessibility violations", async () => {
    const { container } = render(page);
    await expectAccessible(container);
  });
});
