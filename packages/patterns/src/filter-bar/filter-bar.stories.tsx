import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { emptyFilterValue, FilterBar, type FilterBarProps, type FilterDef, type FilterValue } from "./filter-bar.tsx";

const filters: FilterDef[] = [
  { id: "status", label: "Status", multiple: true, options: [{ value: "open", label: "Open" }, { value: "review", label: "In review" }, { value: "closed", label: "Closed" }] },
  { id: "owner", label: "Owner", options: [{ value: "me", label: "Assigned to me" }, { value: "team", label: "My team" }, { value: "none", label: "Unassigned" }] },
  { id: "priority", label: "Priority", multiple: true, options: [{ value: "high", label: "High" }, { value: "normal", label: "Normal" }, { value: "low", label: "Low" }] },
];

function Controlled(props: Partial<FilterBarProps> & { initial?: FilterValue }) {
  const { initial = emptyFilterValue, ...rest } = props;
  const [value, setValue] = useState(initial);
  return <FilterBar filters={filters} value={value} onChange={setValue} resultCount={128} {...rest} />;
}

const meta = {
  title: "Patterns/Filter bar",
  component: FilterBar,
  parameters: { layout: "padded" },
  args: { filters, value: emptyFilterValue, onChange: () => {} },
} satisfies Meta<typeof FilterBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = { render: () => <Controlled /> };
export const WithAppliedFilters: Story = {
  render: () => <Controlled initial={{ query: "refund", filters: { status: ["open", "review"], owner: ["me"] } }} resultCount={7} />,
};
export const SingleResult: Story = { render: () => <Controlled initial={{ query: "INV-2041", filters: {} }} resultCount={1} /> };
export const CountLoading: Story = { render: () => <Controlled resultCount={undefined} /> };
export const SmallScreen: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  render: () => <div className="max-w-sm"><Controlled initial={{ query: "", filters: { status: ["open"] } }} /></div>,
};
