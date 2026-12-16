import { DIRECTION_NAMES, getThemeState, setThemeState, type ContrastPreference, type DirectionName, type ThemePreference } from "@di/tokens";
import { Button, Popover, PopoverContent, PopoverTrigger, RadioGroup, RadioGroupItem } from "@di/ui";
import { SunMoon } from "lucide-react";
import { useState } from "react";
import { humanize } from "../data.ts";

export function ThemeMenu() {
  const [state, setState] = useState(getThemeState);
  const groups = [
    { key: "direction", label: "Direction", options: DIRECTION_NAMES },
    { key: "theme", label: "Theme", options: ["system", "light", "dark"] },
    { key: "contrast", label: "Contrast", options: ["system", "normal", "high"] },
  ] as const;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="sm" icon={<SunMoon aria-hidden />}><span className="sr-only">Appearance: </span><span className="max-sm:sr-only">{humanize(state.direction)}</span></Button>
      </PopoverTrigger>
      <PopoverContent title="Appearance" align="end" className="w-64">
        <div className="flex flex-col gap-4">
          {groups.map(({ key, label, options }) => (
            <div key={key}>
              <p id={`theme-${key}`} className="mb-1.5 text-label font-medium">{label}</p>
              <RadioGroup
                aria-labelledby={`theme-${key}`}
                value={state[key]}
                onValueChange={(value) => setState(setThemeState({ [key]: value as DirectionName & ThemePreference & ContrastPreference }))}
              >
                {options.map((option) => <RadioGroupItem key={option} value={option} label={humanize(option)} />)}
              </RadioGroup>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
