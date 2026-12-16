import {
  Button, Checkbox, cn, Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerFooter, DrawerTrigger, IconButton, Input,
  Popover, PopoverContent, PopoverTrigger, RadioGroup, RadioGroupItem,
} from "@di/ui";
import { ChevronDown, ListFilter, Search, X } from "lucide-react";
import { useRef } from "react";

export interface FilterOption { value: string; label: string }
export interface FilterDef {
  id: string;
  label: string;
  options: FilterOption[];
  /** Allows several values. Otherwise one value at most. */
  multiple?: boolean;
}
export interface FilterValue { query: string; filters: Record<string, string[]> }

export interface FilterBarProps {
  filters: FilterDef[];
  value: FilterValue;
  onChange: (value: FilterValue) => void;
  /** Announced politely whenever it changes. Leave undefined while loading. */
  resultCount?: number | undefined;
  /** Singular and plural nouns for the count. */
  noun?: { one: string; other: string };
  searchLabel?: string;
  searchPlaceholder?: string;
  className?: string;
}

export const emptyFilterValue: FilterValue = { query: "", filters: {} };
export const countActiveFilters = (value: FilterValue) => Object.values(value.filters).reduce((sum, list) => sum + list.length, 0);

function Options({ def, selected, onChange }: { def: FilterDef; selected: string[]; onChange: (next: string[]) => void }) {
  if (def.multiple) {
    return (
      <div className="grid gap-2">
        {def.options.map((option) => (
          <Checkbox
            key={option.value}
            label={option.label}
            checked={selected.includes(option.value)}
            onCheckedChange={(checked) => onChange(checked === true ? [...selected, option.value] : selected.filter((v) => v !== option.value))}
          />
        ))}
      </div>
    );
  }
  return (
    <RadioGroup aria-label={def.label} value={selected[0] ?? ""} onValueChange={(next) => onChange([next])}>
      {def.options.map((option) => <RadioGroupItem key={option.value} value={option.value} label={option.label} />)}
    </RadioGroup>
  );
}

export function FilterBar({
  filters, value, onChange, resultCount, noun = { one: "result", other: "results" }, searchLabel = "Search", searchPlaceholder = "Search", className,
}: FilterBarProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const active = countActiveFilters(value);
  const setFilter = (id: string, next: string[]) => {
    const rest = Object.fromEntries(Object.entries(value.filters).filter(([key]) => key !== id));
    onChange({ ...value, filters: next.length > 0 ? { ...rest, [id]: next } : rest });
  };
  const clearAll = () => {
    onChange({ query: "", filters: {} });
    searchRef.current?.focus();
  };
  const chips = filters.flatMap((def) =>
    (value.filters[def.id] ?? []).map((v) => ({ def, v, text: `${def.label}: ${def.options.find((o) => o.value === v)?.label ?? v}` })),
  );
  const dirty = active > 0 || value.query !== "";

  return (
    <div role="search" aria-label="Filter and search" className={cn("grid gap-3", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="min-w-48 flex-1 sm:max-w-sm">
          <Input
            ref={searchRef}
            type="search"
            aria-label={searchLabel}
            placeholder={searchPlaceholder}
            leading={<Search aria-hidden />}
            value={value.query}
            onChange={(event) => onChange({ ...value, query: event.target.value })}
          />
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {filters.map((def) => {
            const count = value.filters[def.id]?.length ?? 0;
            return (
              <Popover key={def.id}>
                <PopoverTrigger asChild>
                  <Button>
                    <span className="tabular-nums">{count > 0 ? `${def.label} (${count})` : def.label}</span>
                    <ChevronDown aria-hidden />
                  </Button>
                </PopoverTrigger>
                <PopoverContent title={def.label}>
                  <Options def={def} selected={value.filters[def.id] ?? []} onChange={(next) => setFilter(def.id, next)} />
                </PopoverContent>
              </Popover>
            );
          })}
        </div>

        <div className="md:hidden">
          <Drawer>
            <DrawerTrigger asChild>
              <Button icon={<ListFilter aria-hidden />}><span className="tabular-nums">{active > 0 ? `Filters (${active})` : "Filters"}</span></Button>
            </DrawerTrigger>
            <DrawerContent title="Filters">
              <DrawerBody className="grid gap-6">
                {filters.map((def) => (
                  <fieldset key={def.id} className="grid gap-2">
                    <legend className="mb-2 text-label font-medium text-primary">{def.label}</legend>
                    <Options def={def} selected={value.filters[def.id] ?? []} onChange={(next) => setFilter(def.id, next)} />
                  </fieldset>
                ))}
              </DrawerBody>
              <DrawerFooter>
                <Button variant="ghost" onClick={clearAll} unavailableReason={dirty ? undefined : "No filters are applied"}>Clear all</Button>
                <DrawerClose asChild><Button variant="primary">{resultCount === undefined ? "Show results" : `Show ${resultCount} ${resultCount === 1 ? noun.one : noun.other}`}</Button></DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
        <p aria-live="polite" className="ms-auto shrink-0 text-label tabular-nums text-secondary">
          {resultCount !== undefined && `${new Intl.NumberFormat("en").format(resultCount)} ${resultCount === 1 ? noun.one : noun.other}`}
        </p>
      </div>

      {(chips.length > 0 || dirty) && (
      <div className="flex min-h-control-sm flex-wrap items-center gap-2">
        {chips.length > 0 && (
          <ul aria-label="Applied filters" className="contents">
            {chips.map(({ def, v, text }) => (
              <li key={`${def.id}:${v}`} className="inline-flex h-control-sm items-center rounded-control bg-sunken ps-2.5 text-label text-primary">
                {text}
                <IconButton
                  label={`Remove filter ${text}`}
                  size="sm"
                  onClick={() => {
                    setFilter(def.id, (value.filters[def.id] ?? []).filter((x) => x !== v));
                    searchRef.current?.focus();
                  }}
                >
                  <X aria-hidden />
                </IconButton>
              </li>
            ))}
          </ul>
        )}
        {dirty && <Button size="sm" variant="ghost" onClick={clearAll}>Clear all</Button>}
      </div>
      )}
    </div>
  );
}
