import {
  Button, Checkbox, cn, EmptyState, Skeleton, Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@di/ui";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { countActiveFilters, FilterBar, type FilterDef, type FilterValue } from "../filter-bar/filter-bar.tsx";

export interface DataColumn<Row> {
  id: string;
  header: string;
  cell: (row: Row) => ReactNode;
  /** Right-aligned tabular figures. */
  numeric?: boolean;
  sortable?: boolean;
}

export interface DataViewSort { column: string; direction: "ascending" | "descending" }

/** Everything a caller may want in the URL. */
export interface DataViewState {
  filter: FilterValue;
  sort: DataViewSort | null;
  /** Zero-based. */
  page: number;
  /** Ids of selected rows, across pages. */
  selected: string[];
}

export const initialDataViewState: DataViewState = { filter: { query: "", filters: {} }, sort: null, page: 0, selected: [] };

export interface DataViewProps<Row> {
  /** Names the table. */
  label: string;
  columns: DataColumn<Row>[];
  /** Rows of the current page, already filtered and sorted by the caller or the server. */
  rows: Row[];
  getRowId: (row: Row) => string;
  /** Used to name each row's checkbox, for example the invoice number. */
  getRowLabel: (row: Row) => string;
  filters: FilterDef[];
  state: DataViewState;
  onStateChange: (state: DataViewState) => void;
  /** Rows matching the filters, across all pages. */
  total: number;
  pageSize: number;
  status?: "ready" | "loading" | "error";
  onRetry?: () => void;
  /** Buttons shown in the bulk bar while rows are selected. Omit to disable selection. */
  bulkActions?: ReactNode;
  /** Shown when there are no rows and no filters. */
  firstUse: { title: string; description?: ReactNode; action?: ReactNode };
  noun?: { one: string; other: string };
}

const nextSort = (current: DataViewSort | null, column: string): DataViewSort | null => {
  if (current?.column !== column) return { column, direction: "ascending" };
  return current.direction === "ascending" ? { column, direction: "descending" } : null;
};

export function DataView<Row>({
  label, columns, rows, getRowId, getRowLabel, filters, state, onStateChange, total, pageSize, status = "ready", onRetry,
  bulkActions, firstUse, noun = { one: "result", other: "results" },
}: DataViewProps<Row>) {
  const selectable = bulkActions !== undefined;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const criteria = state.filter.query !== "" || countActiveFilters(state.filter) > 0;
  const pageIds = rows.map(getRowId);
  const onPage = pageIds.filter((id) => state.selected.includes(id)).length;
  const allSelected: boolean | "indeterminate" = onPage === 0 ? false : onPage === pageIds.length ? true : "indeterminate";
  const update = (patch: Partial<DataViewState>) => onStateChange({ ...state, ...patch });
  const clearFilters = () => update({ filter: { query: "", filters: {} }, page: 0, selected: [] });

  const toggleAll = () => update({
    selected: allSelected === true ? state.selected.filter((id) => !pageIds.includes(id)) : [...new Set([...state.selected, ...pageIds])],
  });
  const toggleRow = (id: string) => update({ selected: state.selected.includes(id) ? state.selected.filter((x) => x !== id) : [...state.selected, id] });

  const header = (
    <TableHeader>
      <TableRow>
        {selectable && (
          <TableHead className="w-10">
            <Checkbox aria-label={`Select all ${noun.other} on this page`} checked={allSelected} onCheckedChange={toggleAll} unavailableReason={status !== "ready" || rows.length === 0 ? "Nothing to select" : undefined} />
          </TableHead>
        )}
        {columns.map((column) => {
          const sort = state.sort?.column === column.id ? state.sort.direction : "none";
          return (
            <TableHead
              key={column.id}
              {...(column.numeric ? { numeric: true } : {})}
              {...(column.sortable ? { sort, onSort: () => update({ sort: nextSort(state.sort, column.id), page: 0 }) } : {})}
            >
              {column.header}
            </TableHead>
          );
        })}
      </TableRow>
    </TableHeader>
  );

  let body: ReactNode;
  if (status === "error") {
    body = <EmptyState variant="error" title={`${label} did not load`} description="Check your connection and try again. Your filters are kept." headingLevel={3} actions={onRetry && <Button variant="primary" onClick={onRetry}>Try again</Button>} />;
  } else if (status === "loading") {
    body = (
      <>
        <p role="status" className="sr-only">Loading {label}</p>
        <Table label={label} aria-busy stickyHeader={false}>
          {header}
          <TableBody>
            {Array.from({ length: Math.min(pageSize, 8) }, (_, i) => (
              <TableRow key={i}>
                {selectable && <TableCell><Skeleton className="size-5" /></TableCell>}
                {columns.map((column) => <TableCell key={column.id} {...(column.numeric ? { numeric: true } : {})}><Skeleton shape="text" className={cn("w-3/4", column.numeric && "ms-auto w-1/2")} /></TableCell>)}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </>
    );
  } else if (rows.length === 0) {
    body = criteria
      ? <EmptyState variant="no-results" title={`No ${noun.other} match`} description="Remove a filter or search for something else." headingLevel={3} actions={<Button onClick={clearFilters}>Clear filters</Button>} />
      : <EmptyState variant="first-use" title={firstUse.title} description={firstUse.description} actions={firstUse.action} headingLevel={3} />;
  } else {
    body = (
      <Table label={label} stickyHeader={false}>
        {header}
        <TableBody>
          {rows.map((row) => {
            const id = getRowId(row);
            const selected = state.selected.includes(id);
            return (
              <TableRow key={id} selected={selected}>
                {selectable && <TableCell><Checkbox aria-label={`Select ${getRowLabel(row)}`} checked={selected} onCheckedChange={() => toggleRow(id)} /></TableCell>}
                {columns.map((column) => <TableCell key={column.id} {...(column.numeric ? { numeric: true } : {})}>{column.cell(row)}</TableCell>)}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    );
  }

  const from = total === 0 ? 0 : state.page * pageSize + 1;
  const to = Math.min(total, (state.page + 1) * pageSize);
  if (status === "ready" && rows.length === 0 && !criteria) {
    return <EmptyState variant="first-use" title={firstUse.title} description={firstUse.description} actions={firstUse.action} headingLevel={3} />;
  }
  return (
    <div className="grid gap-3">
      <FilterBar
        filters={filters}
        value={state.filter}
        onChange={(filter) => update({ filter, page: 0, selected: [] })}
        resultCount={status === "ready" ? total : undefined}
        noun={noun}
      />
      {selectable && state.selected.length > 0 && (
        <div role="region" aria-label="Bulk actions" className="flex flex-wrap items-center gap-3 rounded-card border border-default bg-elevated px-gutter py-2">
          <p aria-live="polite" className="text-body font-medium tabular-nums">{state.selected.length} selected</p>
          <div className="flex flex-wrap items-center gap-2">{bulkActions}</div>
          <Button size="sm" variant="ghost" className="ms-auto" onClick={() => update({ selected: [] })}>Clear selection</Button>
        </div>
      )}
      {body}
      {status === "ready" && rows.length > 0 && (
        <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-3 text-label text-secondary">
          <p className="tabular-nums">Showing {from}–{to} of {total}</p>
          <div className="flex items-center gap-2">
            <Button size="sm" icon={<ChevronLeft aria-hidden />} onClick={() => update({ page: state.page - 1 })} unavailableReason={state.page === 0 ? "You are on the first page" : undefined}>Previous</Button>
            <span className="tabular-nums">Page {state.page + 1} of {pages}</span>
            <Button size="sm" onClick={() => update({ page: state.page + 1 })} unavailableReason={state.page >= pages - 1 ? "You are on the last page" : undefined}>Next<ChevronRight aria-hidden /></Button>
          </div>
        </nav>
      )}
    </div>
  );
}
