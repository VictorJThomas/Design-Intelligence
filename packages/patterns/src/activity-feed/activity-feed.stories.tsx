import type { Meta, StoryObj } from "@storybook/react-vite";
import { ActivityFeed, type ActivityEvent } from "./activity-feed.tsx";

const now = new Date("2026-11-18T15:00:00");
const events: ActivityEvent[] = [
  { id: "1", actor: "Priya Nair", verb: "moved", object: { label: "Q3 launch plan", href: "#q3" }, detail: "from Draft to Review", at: "2026-11-18T13:05:00" },
  { id: "2", actor: "Tomas Berg", verb: "commented on", object: { label: "Pricing page copy", href: "#pricing" }, detail: "\"Can we show annual savings next to the toggle?\"", at: "2026-11-18T09:40:00" },
  { id: "3", actor: "Amara Okafor", verb: "approved", object: { label: "Invoice template" }, at: "2026-11-17T16:20:00" },
  { id: "4", actor: "Lena Fischer", verb: "invited", object: { label: "diego@example.test" }, detail: "as Editor", at: "2026-11-17T11:02:00" },
  { id: "5", actor: "Tomas Berg", verb: "archived", object: { label: "Old onboarding flow" }, at: "2026-11-13T10:12:00" },
];

const meta = {
  title: "Patterns/Activity feed",
  component: ActivityFeed,
  parameters: { layout: "padded" },
  args: { events, now },
  decorators: [(Story) => <div className="max-w-lg"><Story /></div>],
} satisfies Meta<typeof ActivityFeed>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Loading: Story = { args: { loading: true } };
export const Empty: Story = { args: { events: [] } };
export const SingleEvent: Story = { args: { events: events.slice(0, 1) } };
