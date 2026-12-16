import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@di/ui";
import { Inbox, LayoutDashboard, ListTodo, Settings, Users } from "lucide-react";
import { AppShell } from "./app-shell.tsx";

const meta = {
  title: "Patterns/App shell",
  component: AppShell,
  parameters: { layout: "fullscreen" },
  args: {
    brand: <span className="font-semibold">Northwind</span>,
    brandMark: <span className="font-semibold">N</span>,
    currentPath: "/tasks",
    heading: "Tasks",
    actions: <Button size="sm" variant="primary">New task</Button>,
    nav: [
      { items: [{ label: "Inbox", href: "/inbox", icon: <Inbox aria-hidden />, count: 12 }, { label: "Overview", href: "/overview", icon: <LayoutDashboard aria-hidden /> }, { label: "Tasks", href: "/tasks", icon: <ListTodo aria-hidden />, count: 4 }] },
      { label: "Workspace", items: [{ label: "Members", href: "/members", icon: <Users aria-hidden /> }, { label: "Settings", href: "/settings", icon: <Settings aria-hidden /> }] },
    ],
    children: <div className="p-6 text-secondary">Page content</div>,
  },
} satisfies Meta<typeof AppShell>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
