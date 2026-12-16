import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button.tsx";
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerFooter, DrawerTrigger } from "./drawer.tsx";

const meta = { title: "Components/Drawer" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Example({ side, modal = true, defaultOpen = false }: { side?: "right" | "left" | "bottom"; modal?: boolean; defaultOpen?: boolean }) {
  return (
    <Drawer modal={modal} defaultOpen={defaultOpen}>
      <DrawerTrigger asChild><Button>Invoice details</Button></DrawerTrigger>
      <DrawerContent title="Invoice 1042" description="Issued 3 March, due in 14 days." side={side}>
        <DrawerBody>
          <dl className="grid grid-cols-2 gap-2 text-body">
            <dt className="text-secondary">Customer</dt><dd>Acme</dd>
            <dt className="text-secondary">Amount</dt><dd className="tabular-nums">1,200.00</dd>
          </dl>
        </DrawerBody>
        <DrawerFooter><DrawerClose asChild><Button>Done</Button></DrawerClose></DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export const Right: Story = { render: () => <Example /> };
export const OpenByDefault: Story = { render: () => <Example defaultOpen /> };
export const Left: Story = { render: () => <Example side="left" defaultOpen /> };
export const Bottom: Story = { render: () => <Example side="bottom" defaultOpen /> };
export const NonModal: Story = {
  render: () => (
    <div className="grid gap-3">
      <p className="text-body">The page stays usable while the panel is open.</p>
      <Button>Page action</Button>
      <Example modal={false} defaultOpen />
    </div>
  ),
};
