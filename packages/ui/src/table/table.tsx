import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { createContext, useContext, type ComponentProps } from "react";
import { cn } from "../lib/cn.ts";

type Density = "compact" | "comfortable";
interface TableContext { density: Density; stickyHeader: boolean }
const Ctx = createContext<TableContext>({ density: "comfortable", stickyHeader: true });

const rowHeight = { comfortable: "h-row", compact: "h-[calc(var(--size-row)-8px)]" } as const;

export interface TableProps extends ComponentProps<"table"> {
  /** Names the scroll region for assistive technology. */
  label: string;
  density?: Density;
  /** Keeps the header visible while the body scrolls. Give the region a height with regionClassName. */
  stickyHeader?: boolean;
  regionClassName?: string;
}

/** The wrapper scrolls in both directions and is focusable, so keyboard users can reach clipped columns. */
export function Table({ label, density = "comfortable", stickyHeader = true, className, regionClassName, ...props }: TableProps) {
  return (
    <Ctx value={{ density, stickyHeader }}>
      <div
        role="region"
        aria-label={label}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrollable region must be keyboard reachable
        tabIndex={0}
        className={cn("focus-ring-inset max-w-full overflow-auto rounded-card border border-subtle", regionClassName)}
      >
        <table className={cn("w-full border-separate border-spacing-0 text-left text-body text-primary", className)} {...props} />
      </div>
    </Ctx>
  );
}

export const TableHeader = (props: ComponentProps<"thead">) => <thead {...props} />;
export const TableBody = (props: ComponentProps<"tbody">) => <tbody {...props} />;

export function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return <caption className={cn("caption-bottom px-3 py-2 text-left text-caption text-secondary", className)} {...props} />;
}

export interface TableRowProps extends ComponentProps<"tr"> {
  selected?: boolean;
}
export function TableRow({ selected = false, className, ...props }: TableRowProps) {
  return (
    <tr
      aria-selected={selected || undefined}
      data-state={selected ? "selected" : undefined}
      className={cn(
        "group/row transition-state hover:bg-table-row-hover data-[state=selected]:bg-table-row-selected",
        className,
      )}
      {...props}
    />
  );
}

type SortDirection = "ascending" | "descending" | "none";
export interface TableHeadProps extends ComponentProps<"th"> {
  numeric?: boolean;
  /** Current sort of this column. Setting it, with onSort, makes the header a button. */
  sort?: SortDirection;
  onSort?: () => void;
}

export function TableHead({ numeric, sort, onSort, className, children, ...props }: TableHeadProps) {
  const { density, stickyHeader } = useContext(Ctx);
  const SortIcon = sort === "ascending" ? ArrowUp : sort === "descending" ? ArrowDown : ChevronsUpDown;
  return (
    <th
      scope="col"
      aria-sort={onSort ? (sort ?? "none") : undefined}
      className={cn(
        "border-b border-default bg-table-header-bg px-3 first:border-l-2 first:border-l-transparent text-label font-medium text-secondary",
        rowHeight[density],
        stickyHeader && "sticky top-0 z-10",
        numeric ? "text-right" : "text-left",
        className,
      )}
      {...props}
    >
      {onSort ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            "focus-ring-inset transition-state -mx-2 inline-flex h-full cursor-pointer items-center gap-1 rounded-item px-2 hover:text-primary [&_svg]:size-3.5",
            numeric && "flex-row-reverse",
          )}
        >
          {children}
          <SortIcon aria-hidden className={cn(sort === "none" || !sort ? "text-muted" : "text-primary")} />
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export interface TableCellProps extends ComponentProps<"td"> {
  /** Right-aligned with tabular figures so digits line up. */
  numeric?: boolean;
}
export function TableCell({ numeric, className, ...props }: TableCellProps) {
  const { density } = useContext(Ctx);
  return (
    <td
      className={cn(
        "border-b border-subtle px-3 first:border-l-2 first:border-l-transparent group-data-[state=selected]/row:first:border-l-accent-interactive",
        rowHeight[density],
        // Height is a minimum for a cell, so this padding only shows when content wraps to more than one line.
        density === "compact" ? "py-0.5" : "py-2",
        numeric && "text-right tabular-nums",
        className,
      )}
      {...props}
    />
  );
}
