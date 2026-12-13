# @vyksa/ui

51 typed React 19 components for everyday tools. Use an ESM application with React and React DOM 19 and a bundler that handles CSS. Copy the local package into your application directory and install it.

```sh
pnpm add ./vyksa-ui-0.1.0.tgz
```

Import the stylesheet once in the application entry. The component exports include TypeScript declarations with usage examples.

```tsx
import { useState } from "react"
import { Card, DatePicker, Stack, Switch } from "@vyksa/ui"
import "@vyksa/ui/styles.css"

export function Reminder() {
  const [day, setDay] = useState<string | null>(null)
  return (
    <Card>
      <Stack>
        <DatePicker label="Due date" value={day} onValueChange={setDay} />
        <Switch defaultChecked>Remind me in the morning</Switch>
      </Stack>
    </Card>
  )
}
```

Date fields use local calendar dates in `YYYY-MM-DD` format. A range is a pair of dates in `{ start, end }`. Time values use `HH:mm`. Pass valid strings for initial values and limits. For a controlled date field, use `null` to clear the selection. For an uncontrolled field, omit `value` and optionally supply `defaultValue`.

## Appearance

Set `data-vyksa-theme="light"` or `data-vyksa-theme="dark"` on the html element. Leaving the attribute off follows the system setting. Set `data-vyksa-density="compact"` for shorter controls. Override tokens after the stylesheet import. Check text contrast in both themes when changing the accent.

```css
:root {
  --vyksa-motion: 255ms;
  --vyksa-color-accent: #cc420c;
}
```

## Combobox keyboard access

Type to filter, use the arrow keys to highlight an option and press Enter to select it. Escape dismisses the suggestions. Tab and Shift+Tab move to adjacent controls. Give the field a descriptive label, which also names its listbox.
