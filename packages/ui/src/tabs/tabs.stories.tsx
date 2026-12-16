import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs.tsx";

const meta = { title: "Components/Tabs" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Example({ variant, many = false }: { variant?: "underline" | "pill"; many?: boolean }) {
  const names = many ? Array.from({ length: 14 }, (_, i) => `Section ${i + 1}`) : ["Open", "Closed", "All"];
  return (
    <div className={many ? "w-80" : undefined}>
      <Tabs defaultValue="tab-0">
        <TabsList variant={variant} aria-label="Issues">
          {names.map((n, i) => <TabsTrigger key={n} value={`tab-${i}`} count={many ? undefined : [12, 40, 52][i]}>{n}</TabsTrigger>)}
        </TabsList>
        {names.map((n, i) => <TabsContent key={n} value={`tab-${i}`}>{n} content</TabsContent>)}
      </Tabs>
    </div>
  );
}

export const Underline: Story = { render: () => <Example /> };
export const Pill: Story = { render: () => <Example variant="pill" /> };
export const OverflowScrolls: Story = { render: () => <Example many /> };
export const PillOverflow: Story = { render: () => <Example variant="pill" many /> };
