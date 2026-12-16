/**
 * One native composition per direction. Showing each in its own element, not the same card four
 * times, is the point: a direction is a way of composing, and the tokens only carry it.
 * All people, companies and figures are invented.
 */
import type { DirectionName } from "@di/tokens";
import { Badge, Button, Checkbox, Field, Input, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@di/ui";
import { ArrowRight, CircleCheck, CircleDashed, CircleDot } from "lucide-react";
import type { ReactNode } from "react";

const ISSUES = [
  { id: "ATL-214", title: "Sync stalls when a device reconnects mid-upload", icon: <CircleDot aria-label="In progress" className="size-4 text-status-warning" />, who: "Ines", when: "2h", selected: true },
  { id: "ATL-209", title: "Keep draft comments after closing the panel", icon: <CircleDashed aria-label="To do" className="size-4 text-muted" />, who: "Tomas", when: "5h", selected: false },
  { id: "ATL-201", title: "Export ignores the active date filter", icon: <CircleDashed aria-label="To do" className="size-4 text-muted" />, who: "Priya", when: "1d", selected: false },
  { id: "ATL-198", title: "Show who changed a permission, and when", icon: <CircleCheck aria-label="Done" className="size-4 text-status-success" />, who: "Ines", when: "2d", selected: false },
];
const Quiet = () => (
  <div className="p-4 sm:p-6">
    <div className="rounded-card border border-subtle bg-surface">
      <div className="flex h-12 items-center gap-2 border-b border-subtle px-4">
        <h3 className="text-body font-medium">Current cycle</h3><span className="text-label tabular-nums text-muted">4 of 11</span>
        <Button size="sm" variant="primary" className="ml-auto">New issue</Button>
      </div>
      <ul className="p-1.5">
        {ISSUES.map((i) => (
          <li key={i.id} className={`flex h-row items-center gap-3 rounded-item px-2.5 ${i.selected ? "bg-selected" : "hover:bg-hover"}`}>
            {i.icon}<span className="w-16 shrink-0 font-mono text-caption text-muted max-sm:hidden">{i.id}</span>
            <span className="min-w-0 flex-1 truncate">{i.title}</span>
            <span className="text-label text-secondary max-sm:hidden">{i.who}</span><span className="w-7 text-right text-label tabular-nums text-muted">{i.when}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Editorial = () => (
  <div className="px-5 pb-10 pt-8 sm:px-10 sm:pt-12">
    <p className="text-label text-secondary">Field notes, winter issue</p>
    <h3 className="mt-5 max-w-[14ch] font-display text-display">The harbour that taught itself to <em>listen</em></h3>
    <div className="mt-8 grid gap-8 border-t border-default pt-5 sm:grid-cols-[9rem_1fr]">
      <p className="text-label text-secondary">Words by Marit Solheim<br />14 minutes</p>
      <div className="max-w-[60ch] text-reading">
        <p>Before dawn the pilots switch off their radios. For eleven minutes the only instrument in use is a length of steel cable, strung under the pier in 1931 and never replaced.</p>
        <Button variant="ghost" className="-ml-3.5 mt-4 text-accent">Continue reading <ArrowRight aria-hidden /></Button>
      </div>
    </div>
  </div>
);

const PAYOUTS = [
  { to: "Halden Freight", date: "12 Dec", status: "Paid", tone: "success", amount: "18,240.00" },
  { to: "Brightwater Print", date: "12 Dec", status: "Pending", tone: "warning", amount: "2,915.40" },
  { to: "Osei & Daughters", date: "11 Dec", status: "Failed", tone: "danger", amount: "640.00" },
] as const;
const Fintech = () => (
  <div className="p-4 sm:p-6">
    <dl>
      <dt className="text-label text-secondary">Available balance</dt>
      <dd className="mt-1 text-display tabular-nums">$84,310<span className="text-muted">.22</span></dd>
    </dl>
    <p className="mt-2 text-label text-secondary">$87,225.62 held, less $2,915.40 in pending payouts</p>
    <Table label="Recent payouts" className="mt-0" regionClassName="mt-6 bg-surface">
      <TableHeader><TableRow><TableHead>Recipient</TableHead><TableHead className="max-sm:hidden">Date</TableHead><TableHead>Status</TableHead><TableHead numeric>Amount, USD</TableHead></TableRow></TableHeader>
      <TableBody>
        {PAYOUTS.map((p) => <TableRow key={p.to}><TableCell>{p.to}</TableCell><TableCell className="text-secondary max-sm:hidden">{p.date}</TableCell><TableCell><Badge tone={p.tone} dot>{p.status}</Badge></TableCell><TableCell numeric>{p.amount}</TableCell></TableRow>)}
      </TableBody>
    </Table>
  </div>
);

const Expressive = () => (
  <div className="p-3 sm:p-4">
    <div className="rounded-overlay bg-brand-feature px-6 pb-7 pt-10 text-brand-on-feature sm:px-9 sm:pt-16">
      <h3 className="max-w-[9ch] font-display text-display">Grow dinner on the fire escape</h3>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-[34ch] text-reading">Six seedlings, one railing planter, and a text when they are thirsty.</p>
        <Button size="lg" variant="primary">Start a planter</Button>
      </div>
    </div>
  </div>
);

export const SPECIMENS: Record<DirectionName, () => ReactNode> = { quiet: Quiet, editorial: Editorial, fintech: Fintech, expressive: Expressive };

/** The same controls in every direction, to show what tokens change and what stays constant. */
export const Controls = () => (
  <div className="grid grid-cols-1 gap-5 p-4 sm:p-6">
    <div className="flex flex-wrap gap-2"><Button variant="primary">Save changes</Button><Button>Preview</Button><Button variant="ghost">Cancel</Button></div>
    <Field label="Workspace name" description="Shown to everyone you invite."><Input defaultValue="Atlas" /></Field>
    <Field label="Billing email" error="Enter an address with an @ sign."><Input defaultValue="accounts.atlas.example" /></Field>
    <Checkbox label="Send a weekly summary" defaultChecked />
    <Switch label="Two-step sign-in" description="Applies to all members." defaultChecked />
    <div className="flex flex-wrap gap-2"><Badge tone="success" dot>Active</Badge><Badge tone="warning" dot>Expires soon</Badge><Badge tone="danger" dot>Overdue</Badge><Badge>Draft</Badge></div>
  </div>
);
