# Vyksa UI

A React 19 component library for building tools like planners, dashboards and editors. Choose from **52 TypeScript components**, explore **156 runnable recipes**, or open one of **10 example apps** to see how the pieces work together.

[Live playground](https://vyksa.github.io/ui/#Overview) · [Quick start](#quick-start) · [Installation](#installation) · [Recipes](#recipes) · [Component directory](#component-directory) · [Localization](#localization) · [Theming](#theming) · [Example apps](#example-apps) · [Accessibility](#accessibility) · [Development](#development) · [Troubleshooting](#troubleshooting)

![Vyksa UI playground showing the theme and density controls, category filters, calendar, date picker and time picker](docs/Overview.png)

## Quick start

Open the [live playground](https://vyksa.github.io/ui/#Overview) to try the components in your browser.

To run it locally, use Node.js 24 and pnpm 11. The [workspace manifest](package.json) pins pnpm 11.25.0. Run the following in a terminal with Git installed.

```sh
git clone https://github.com/Vyksa/ui.git
cd ui
pnpm install --frozen-lockfile
pnpm dev
```

For local development, open the URL Vite prints. The links below open the published playground on GitHub Pages.

| Start here | What to try |
| --- | --- |
| [Components](https://vyksa.github.io/ui/#Overview) | Filter by category, switch themes, then compare compact and regular controls. |
| [Select](https://vyksa.github.io/ui/#Select) | Open **Preview**, try a recipe under **Examples**, then find the callback type under **API**. |
| [Examples](https://vyksa.github.io/ui/#Examples) | Run a complete app and inspect its source alongside the demo. |
| [Desk](https://vyksa.github.io/ui/#Desk) | Add a task, start a focus session and try the end chime. |

The playground follows the first supported language in your browser preferences (Russian or English) and falls back to English. Choose **RU** or **EN** in the header to override this setting. The browser remembers your selection across visits. In Russian, component search accepts both Russian names and API identifiers.

The playground works without a backend. Desk, Journal and playground preferences use browser storage. The other nine apps keep temporary state while mounted. Use sample data and expect a fresh browser profile to start with the defaults.

## Installation

The repository root is a private pnpm workspace. The installable package is [`@vyksa/ui`](packages/ui/package.json), currently version **0.1.0**. These instructions build it directly from the checkout.

| Your application needs | Why |
| --- | --- |
| `react` and `react-dom` matching `^19` | Both are peer dependencies supplied by the app. |
| An ESM build with CSS imports | The package exposes a JavaScript entry and a separate stylesheet. |
| A browser with modern CSS support | The default palette uses `light-dark()` and `color-scheme`. |
| React 19 type definitions for TypeScript projects | The package ships declarations that reference React types. |

### Build an archive for another project

Run these commands at the repository root after installing dependencies.

```sh
pnpm --filter @vyksa/ui build
mkdir -p dist
pnpm --filter @vyksa/ui pack --pack-destination "$PWD/dist"
```

Copy `dist/vyksa-ui-0.1.0.tgz` into your React application's root. Run the next command **inside that application**. Keep the archive available to any machine that installs from this local path.

```sh
pnpm add ./vyksa-ui-0.1.0.tgz
```

### Use the package inside this workspace

Follow the [playground manifest](apps/playground/package.json) and declare `"@vyksa/ui": "workspace:*"` in the consuming workspace package's dependencies. Run `pnpm install` at the root and build the library before resolving its distribution files. The playground has its own source aliases for development.

### Render your first component

Import the stylesheet once at the application entry. Place this example in a TSX file and render `<Reminder />` in your app. Choose a day, switch reminders off and back on, then clear the date.

```tsx
import { useState } from "react"
import { Button, Card, DatePicker, Stack, Switch } from "@vyksa/ui"
import "@vyksa/ui/styles.css"

export function Reminder() {
  const [day, setDay] = useState<string | null>(null)
  const [enabled, setEnabled] = useState(true)

  return (
    <Card>
      <Stack>
        <Switch checked={enabled} onCheckedChange={setEnabled}>
          Remind me
        </Switch>
        <DatePicker
          label="Due date"
          value={day}
          onValueChange={setDay}
          disabled={!enabled}
        />
        <output>{enabled && day ? day : "No reminder scheduled"}</output>
        <Button variant="secondary" disabled={!day} onClick={() => setDay(null)}>
          Clear date
        </Button>
      </Stack>
    </Card>
  )
}
```

The example keeps the chosen date when reminders are disabled. The clear action resets it explicitly. Scheduling a notification or persisting the choice belongs to the application.

## Recipes

Each example below assumes the stylesheet is already loaded. For three variations of every component, browse [Recipes.tsx](apps/playground/src/Recipes.tsx) or open the component's **Examples** tab in the live playground.

### Choosing who owns state

| Interaction | Initial state managed by the control | State managed by your app |
| --- | --- | --- |
| Text entry | `defaultValue` | `value` and `onChange`, read `event.currentTarget.value` |
| Checkbox or switch | `defaultChecked` | `checked` and `onCheckedChange` |
| Toggle button | `defaultPressed` | `pressed` and `onPressedChange` |
| Select, slider or date field | `defaultValue` | `value` and `onValueChange` |
| Command palette | Parent supplies initial visibility | `open` and `onOpenChange` |
| Pagination | Parent supplies initial page | `page`, `pages` and `onPageChange`, starting at 1 |

Use a default when a control can manage its own edits. Keep the value in React state when another control needs to reset, validate or display it. Keep the same ownership model for the lifetime of the control.

### Validate a field on submit

`Field` associates its label, hint and error with a single child control. Give the button an explicit submit type. This example catches whitespace-only input and clears the error as the user edits.

```tsx
import { useState } from "react"
import { Button, Field, Input, Stack } from "@vyksa/ui"

export function TaskForm({ onCreate }: { onCreate: (title: string) => void }) {
  const [title, setTitle] = useState("")
  const [error, setError] = useState<string>()

  return (
    <form onSubmit={event => {
      event.preventDefault()
      if (!title.trim()) {
        setError("Enter a task title.")
        return
      }
      onCreate(title.trim())
      setTitle("")
    }}>
      <Stack>
        <Field label="Task" hint="Start with a verb." error={error}>
          <Input name="title" value={title} onChange={event => {
            setTitle(event.currentTarget.value)
            setError(undefined)
          }} />
        </Field>
        <Button type="submit">Add task</Button>
      </Stack>
    </form>
  )
}
```

### Choose a view with typed options

Use `SegmentedControl` for a few visible options, `Select` for a collapsed list, or `Combobox` for a searchable list of strings. Keep each option's value unique and stable when changing its visible label.

```tsx
import { useState } from "react"
import { Select, type Choice } from "@vyksa/ui"

type View = "day" | "week" | "month"

const views: Choice<View>[] = [
  { value: "day", label: "Today" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
]

export function ViewPicker() {
  const [view, setView] = useState<View | null>(null)
  return (
    <Select<View>
      label="Calendar view"
      placeholder="Choose a view"
      items={views}
      value={view}
      onValueChange={setView}
    />
  )
}
```

### Collect dates and times

Dates are local calendar strings. Keep them as `YYYY-MM-DD` when a user means a particular day. Turning a day into a UTC timestamp and formatting it in another time zone can shift the displayed date.

| Control | Value | Details |
| --- | --- | --- |
| `Calendar`, `DatePicker` | `"2027-05-04"` | Supply valid dates for inclusive `min` and `max`. |
| `DateRangePicker` | `{ start: "2027-05-04", end: "2027-05-06" }` | Use `startName` and `endName` for separate form fields. |
| `TimePicker` | `"14:30"` | `hourCycle` accepts 12 or 24. The value stays in `HH:mm`. |

Use `null` to clear a controlled field. For an uncontrolled field, omit `value` and optionally pass `defaultValue`.

```tsx
import { DateRangePicker, Stack, TimePicker } from "@vyksa/ui"

export function Stay() {
  return (
    <Stack>
      <DateRangePicker
        label="Stay"
        min="2027-05-01"
        max="2027-05-31"
        defaultValue={{ start: "2027-05-04", end: "2027-05-06" }}
        startName="arrival"
        endName="departure"
        required
      />
      <TimePicker label="Check-in" name="time" hourCycle={12} defaultValue="14:30" />
    </Stack>
  )
}
```

### Compose a dialog

Use the trigger's `render` prop to make a Vyksa button the interactive element. Give the dialog a title and provide an explicit close action. Keep settings in the parent when they should survive closing the dialog.

```tsx
import { useState } from "react"
import { Button, Dialog, Stack, Switch } from "@vyksa/ui"

export function Preferences() {
  const [sound, setSound] = useState(false)
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>Preferences</Button>} />
      <Dialog.Content>
        <Stack>
          <Dialog.Title>Focus sessions</Dialog.Title>
          <Dialog.Description>Changes apply immediately.</Dialog.Description>
          <Switch checked={sound} onCheckedChange={setSound}>End chime</Switch>
          <Dialog.Close render={<Button>Done</Button>} />
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  )
}
```

### Show feedback after an action

Mount the provider above every component that needs its manager. Here the notification appears after the supplied save function resolves. Keep important errors visible near the action as well.

```tsx
import { Button, Toast } from "@vyksa/ui"

type SaveProps = { save: () => Promise<void> }

function SaveButton({ save }: SaveProps) {
  const { add } = Toast.useManager()
  return (
    <Button onClick={async () => {
      try {
        await save()
        add({ title: "Changes saved" })
      } catch {
        add({ title: "Save failed. Try again." })
      }
    }}>
      Save
    </Button>
  )
}

export function EditorActions(props: SaveProps) {
  return (
    <Toast.Provider label="Editor notifications">
      <SaveButton {...props} />
    </Toast.Provider>
  )
}
```

### Filter, sort and page through rows

`DataTable` searches the string representation of each column's `value`. Return a number for numeric sorting and use `render` for presentation. For example, sorting the values below puts 9 before 12 even though the cells include a unit.

```tsx
import { DataTable, type Column } from "@vyksa/ui"

type Project = { id: string; name: string; hours: number }

const columns: Column<Project>[] = [
  { label: "Project", value: row => row.name },
  { label: "Hours", value: row => row.hours, render: row => row.hours + " h" },
]

export function Timesheet() {
  return (
    <DataTable
      label="Hours by project"
      rows={[
        { id: "p1", name: "Studio", hours: 12 },
        { id: "p2", name: "Ledger", hours: 9 },
        { id: "p3", name: "Agenda", hours: 3 },
      ]}
      columns={columns}
      rowKey={row => row.id}
      pageSize={2}
    />
  )
}
```

Use a stable row identifier across sorts. Filtering, sorting and pagination operate on the rows in memory. For server-driven results, compose `Table` with controlled `Pagination` and fetch the requested page in your app.

## Component directory

Each component link opens its live preview on GitHub Pages. The source links work directly on GitHub. See the [package entry](packages/ui/src/index.tsx) for the public exports and the [generated reference](apps/playground/src/reference.json) for the playground's prop data.

### Buttons and basic controls

[Source](packages/ui/src/Controls.tsx)

| Component | Usage |
| --- | --- |
| [Button](https://vyksa.github.io/ui/#Button) | Primary action with a fixed outer edge. Set type to submit to submit a form. |
| [IconButton](https://vyksa.github.io/ui/#IconButton) | Square action. Supply an aria-label that describes the action. |
| [Input](https://vyksa.github.io/ui/#Input) | Native single-line input with an inset focus ring. Pair it with Field for errors. |
| [Textarea](https://vyksa.github.io/ui/#Textarea) | Multiline input with native rows, validation and vertical resizing. |
| [Card](https://vyksa.github.io/ui/#Card) | A padded surface for related content. Pass standard div props. |
| [Separator](https://vyksa.github.io/ui/#Separator) | Horizontal thematic break with token-based spacing. |
| [Checkbox](https://vyksa.github.io/ui/#Checkbox) | Labeled checkbox. Pass indeterminate for a partially selected group. |
| [Switch](https://vyksa.github.io/ui/#Switch) | Immediate on/off setting. Use checked and onCheckedChange for controlled mode. |
| [Tooltip](https://vyksa.github.io/ui/#Tooltip) | Short description shown on hover or keyboard focus. The trigger must forward its ref and props. |

### Sliders and choices

[Source](packages/ui/src/Adjustments.tsx)

| Component | Usage |
| --- | --- |
| [Slider](https://vyksa.github.io/ui/#Slider) | Horizontal numeric control with optional engraved scale. Use onValueCommitted for costly updates. |
| [SegmentedControl](https://vyksa.github.io/ui/#SegmentedControl) | Radio group with a sliding indicator. Defaults to the first enabled option. |
| [Select](https://vyksa.github.io/ui/#Select) | Anchored choice list with typeahead. Use unique string values. An empty list disables the trigger. |

### Overlays and notifications

[Source](packages/ui/src/Overlays.tsx)

| Component | Usage |
| --- | --- |
| [Dialog](https://vyksa.github.io/ui/#Dialog) | Modal surface with focus containment. Compose Root, Trigger, Content, Title and Close. |
| [Popover](https://vyksa.github.io/ui/#Popover) | Nonmodal anchored content. Supply a Title or aria-label on Content. |
| [DropdownMenu](https://vyksa.github.io/ui/#DropdownMenu) | Keyboard-navigable action list. Item onClick runs the action and closes the menu by default. |
| [Toast](https://vyksa.github.io/ui/#Toast) | Wrap an area in Provider and call useManager in a descendant to add or close notifications. |

### Layout and typography

[Source](packages/ui/src/Layout.tsx)

| Component | Usage |
| --- | --- |
| [Flex](https://vyksa.github.io/ui/#Flex) | Flex row with a token-sized gap. Numeric spacing is in pixels. |
| [Stack](https://vyksa.github.io/ui/#Stack) | Vertical flow. Use gap to space siblings without margins. |
| [Grid](https://vyksa.github.io/ui/#Grid) | Equal columns or a custom CSS grid template. Defaults to responsive 220px tracks. |
| [Container](https://vyksa.github.io/ui/#Container) | Centered content region with a maximum inline size and built-in gutters. |
| [ScrollArea](https://vyksa.github.io/ui/#ScrollArea) | Bounded keyboard-scrollable region. Supply an accessible name via label. |
| [ButtonGroup](https://vyksa.github.io/ui/#ButtonGroup) | Groups related actions with a shared accessible name. |
| [Text](https://vyksa.github.io/ui/#Text) | Inline type scale for captions, body copy, headings and numeric readouts. |

### Form controls

[Source](packages/ui/src/Forms.tsx)

| Component | Usage |
| --- | --- |
| [Toggle](https://vyksa.github.io/ui/#Toggle) | Pressable binary action. Set pressed for controlled use or defaultPressed for local state. |
| [Field](https://vyksa.github.io/ui/#Field) | Associates one text control with its label, hint and validation error. |
| [RadioGroup](https://vyksa.github.io/ui/#RadioGroup) | Keyboard-navigable single choice group with an optional form name. |
| [Combobox](https://vyksa.github.io/ui/#Combobox) | Search a list of unique strings and submit the selected item. |
| [FileUpload](https://vyksa.github.io/ui/#FileUpload) | OS file chooser. Pass onFiles to process the selected files locally. No upload is performed. |
| [ColorPicker](https://vyksa.github.io/ui/#ColorPicker) | Native color well with a live hex readout. Use six-digit hex values. |

### Navigation

[Source](packages/ui/src/Navigation.tsx)

| Component | Usage |
| --- | --- |
| [Tabs](https://vyksa.github.io/ui/#Tabs) | Content sections with stable values. Arrow keys can focus disabled tabs for discovery, but cannot activate them. |
| [NavigationMenu](https://vyksa.github.io/ui/#NavigationMenu) | Horizontal route navigation that wraps at smaller sizes. |
| [Sidebar](https://vyksa.github.io/ui/#Sidebar) | Vertical navigation for a page or application section. |
| [Breadcrumbs](https://vyksa.github.io/ui/#Breadcrumbs) | Path to the current page. The final item is rendered as text. |
| [Pagination](https://vyksa.github.io/ui/#Pagination) | One-based pagination for a controlled page number. |

### Data and feedback

[Source](packages/ui/src/Display.tsx)

| Component | Usage |
| --- | --- |
| [Badge](https://vyksa.github.io/ui/#Badge) | Small inline status or category. |
| [Avatar](https://vyksa.github.io/ui/#Avatar) | Avatar with a stable size and initials fallback for failed or missing photos. |
| [Table](https://vyksa.github.io/ui/#Table) | Scrollable semantic table. Provide thead, tbody and an accessible name. |
| [Accordion](https://vyksa.github.io/ui/#Accordion) | Collapsible sections. Use unique string values and an array for defaultValue. |
| [Alert](https://vyksa.github.io/ui/#Alert) | Inline feedback. Use danger for urgent messages announced as alerts. |
| [Progress](https://vyksa.github.io/ui/#Progress) | Determinate progress with a bounded numeric value. |
| [Spinner](https://vyksa.github.io/ui/#Spinner) | Busy indicator for short operations. |
| [Skeleton](https://vyksa.github.io/ui/#Skeleton) | Decorative content placeholder. Set aria-busy on the enclosing region. |
| [EmptyState](https://vyksa.github.io/ui/#EmptyState) | Centered empty state with optional explanation and recovery action. |

### Drawers, commands and interactive tables

[Source](packages/ui/src/Advanced.tsx)

| Component | Usage |
| --- | --- |
| [CommandPalette](https://vyksa.github.io/ui/#CommandPalette) | A searchable, controlled command dialog. Commands are matched by visible label. |
| [DataTable](https://vyksa.github.io/ui/#DataTable) | Client-side filtering, column sorting and pagination. The source rows are never mutated. |
| [Drawer](https://vyksa.github.io/ui/#Drawer) | Edge sheet sharing Dialog’s focus management, close actions and titles. |
| [ContextMenu](https://vyksa.github.io/ui/#ContextMenu) | Contextual actions opened by right click or long press. Include a keyboard-accessible alternative. |

### Dates and times

[Source](packages/ui/src/Dates.tsx)

| Component | Usage |
| --- | --- |
| [Calendar](https://vyksa.github.io/ui/#Calendar) | Inline monthly calendar with locale-aware keyboard navigation. |
| [DatePicker](https://vyksa.github.io/ui/#DatePicker) | A typed date field and an anchored calendar. min and max are inclusive. |
| [DateRangePicker](https://vyksa.github.io/ui/#DateRangePicker) | Start and end fields with an interactive range calendar. |
| [TimePicker](https://vyksa.github.io/ui/#TimePicker) | Keyboard-editable hours and minutes. Values use HH:mm in either display cycle. |

### Public TypeScript types

Import types from the same package root with `import type`. For example, a wrapper around a button can accept `ButtonProps` and forward native button attributes along with `variant` and `size`.

| Types | Use |
| --- | --- |
| `ButtonProps` | Button variants include `primary`, `secondary`, `ghost` and `danger`. Sizes are `sm`, `md` and `lg`. |
| `Choice<T>`, `SelectProps<T>`, `SegmentedControlProps<T>` | Share a string union across option values, callbacks and state. |
| `SliderProps` | Forward range limits, labels, units and change handlers. |
| `DateProps`, `DateRange` | Model a date control or a pair of calendar dates. |
| `NavigationProps` | Reuse link items and current location across navigation surfaces. |
| `Column<Row>` | Type table value accessors and optional cell renderers. |
| `Tone` | Use the shared `neutral`, `accent`, `success` and `danger` palette. |

## Localization

Wrap the app or a subtree in [I18nProvider](https://vyksa.github.io/ui/#I18nProvider). Change `locale` at runtime to switch languages.

```tsx
import { I18nProvider, Combobox, DatePicker } from "@vyksa/ui";

<I18nProvider locale="ru-RU">
  <Combobox label="Город" items={["Выкса", "Москва", "Самара"]} />
  <DatePicker label="Дата" defaultValue="2027-05-04" />
</I18nProvider>
```

Vyksa uses Russian for `ru` and regional variants such as `ru-RU`, and English for other locales. Without a provider, React Aria uses the browser locale. Set an explicit locale for consistent server rendering. Dates, slider numbers and table sorting follow the locale. Date and time values keep their existing formats.

The library translates built-in placeholders, empty results and accessibility labels. Supply your own translated labels, items and children, and set the page’s `lang` attribute. Explicit labels and placeholders take precedence.

## Theming

The [token stylesheet](packages/ui/src/tokens.css) defines the default palette, dimensions and timing. Apply settings to the document root so that overlays rendered outside the application's main container inherit them too.

```html
<html lang="en" data-vyksa-theme="dark" data-vyksa-density="compact">
```

Set `data-vyksa-theme` to `light` or `dark`. Remove it to follow the system preference. Remove `data-vyksa-density` to restore regular spacing. You can change both at runtime.

```js
const root = document.documentElement
root.dataset.vyksaTheme = "light"
root.dataset.vyksaDensity = "compact"

// Restore the defaults.
delete root.dataset.vyksaTheme
delete root.dataset.vyksaDensity
```

### Token reference

Load your overrides after `@vyksa/ui/styles.css`. Paired colors below are listed in light and dark order.

| CSS custom property | Default | Purpose |
| --- | --- | --- |
| `--vyksa-color-bg` | `#f8f8f6` / `#121211` | Page background |
| `--vyksa-color-surface` | `#fff` / `#1b1b1a` | Cards and surfaces |
| `--vyksa-color-fill` | `#f1f1ee` / `#2b2b29` | Inset areas |
| `--vyksa-color-text` | `#20201d` / `#fafafa` | Main text |
| `--vyksa-color-muted` | `#5e5e58` / `#b0afa9` | Secondary text |
| `--vyksa-color-border` | `#e5e5e0` / `#333331` | Dividers and edges |
| `--vyksa-color-accent` | `#cc420c` | Emphasis and selected states |
| `--vyksa-focus` | `#ad370b` / `#ff9064` | Focus indicator |
| `--vyksa-height` | `38px`, compact `32px` | Control height |
| `--vyksa-space-4` | `16px`, compact `12px` | Shared spacing |
| `--vyksa-radius-md`, `--vyksa-radius-lg` | `8px`, `14px` | Corner radii |
| `--vyksa-font` | System stack ending in Segoe UI and sans-serif | Typeface |
| `--vyksa-motion` | `255ms` | Base transition duration |
| `--vyksa-fast` | 75% of base duration | Short transitions |
| `--vyksa-ease` | `cubic-bezier(0.22, 0.75, 0.22, 1)` | Transition curve |

### Customize a page

This example tightens the radii, speeds up transitions and uses the active theme for the application's own page background and text.

```css
:root {
  --vyksa-radius-md: 6px;
  --vyksa-radius-lg: 10px;
  --vyksa-motion: 180ms;
}

body {
  margin: 0;
  background: var(--vyksa-color-bg);
  color: var(--vyksa-color-text);
  font-family: var(--vyksa-font);
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --vyksa-motion: 0ms;
  }
}
```

After changing colors, inspect focus, selection, hover, pressed and disabled states in both themes. Recheck contrast on the actual backgrounds used by your application.

## Example apps

[Desk](apps/playground/src/Desk.tsx) combines a [flip clock](apps/playground/src/FlipClock.tsx), focus timer and task list. Look here for an example of coordinating several controls with persistent state.

![Desk with a 25-minute focus timer and a list of four tasks, one completed](docs/Desk.png)

The [gallery](apps/playground/src/Gallery.tsx) contains ten more apps. Try a live demo or read its implementation on GitHub.

| Live demo | Try it | Source |
| --- | --- | --- |
| [Ledger](https://vyksa.github.io/ui/#Examples/Ledger) | Record an expense and filter transactions. | [Ledger.tsx](apps/playground/src/examples/Ledger.tsx) |
| [Agenda](https://vyksa.github.io/ui/#Examples/Agenda) | Pick a day and schedule an event. | [Agenda.tsx](apps/playground/src/examples/Agenda.tsx) |
| [Studio](https://vyksa.github.io/ui/#Examples/Studio) | Move a task across the board. | [Studio.tsx](apps/playground/src/examples/Studio.tsx) |
| [Pulse](https://vyksa.github.io/ui/#Examples/Pulse) | Edit the rhythm and press Play to enable audio. | [Pulse.tsx](apps/playground/src/examples/Pulse.tsx) |
| [Shelf](https://vyksa.github.io/ui/#Examples/Shelf) | Find a book and mark it as read. | [Shelf.tsx](apps/playground/src/examples/Shelf.tsx) |
| [Habit](https://vyksa.github.io/ui/#Examples/Habit) | Log a walk and check weekly progress. | [Habit.tsx](apps/playground/src/examples/Habit.tsx) |
| [Voyage](https://vyksa.github.io/ui/#Examples/Voyage) | Change the destination and dates. | [Voyage.tsx](apps/playground/src/examples/Voyage.tsx) |
| [Pigment](https://vyksa.github.io/ui/#Examples/Pigment) | Shuffle a palette and inspect its CSS. | [Pigment.tsx](apps/playground/src/examples/Pigment.tsx) |
| [Invoice](https://vyksa.github.io/ui/#Examples/Invoice) | Add a line and check the total before printing. | [Invoice.tsx](apps/playground/src/examples/Invoice.tsx) |
| [Journal](https://vyksa.github.io/ui/#Examples/Journal) | Create an entry and reload to check local saving. | [Journal.tsx](apps/playground/src/examples/Journal.tsx) |

## Accessibility

Use the [review notes](REVIEW.md) alongside the [browser fixtures](apps/playground/audit/fixtures.tsx). They describe test coverage, observations from manual review and limits of automated checks.

### Integration checklist

- Give every icon-only action a meaningful `aria-label`. Keep essential instructions visible even when the tooltip is closed.
- Supply a visible label for each field. Check that hints and validation errors are announced when focus reaches an invalid input.
- Give dialogs titles, name popovers, and offer a visible alternative to context-menu actions.
- Choose an accordion `headingLevel` that fits the surrounding document. The default is level 2.
- Give tables a caption or accessible name. Test horizontal scrolling at narrow widths and keep row actions reachable.
- Mark a loading region with `aria-busy` when using decorative skeletons. Reserve urgent alerts for messages requiring immediate attention.
- Test keyboard navigation, reduced motion, browser zoom and your application's custom colors. Include screen-reader testing on the target platforms.

### Keyboard checks to repeat in your app

| Surface | Try | Expected behavior |
| --- | --- | --- |
| Combobox | Type a query, use arrows, press Enter | Highlight moves and the chosen option is committed. |
| Select | Open, navigate, press Escape, then Tab | The popup closes and navigation continues in document order. |
| Dialog or drawer | Tab and Shift+Tab, then Escape | Focus stays within the open modal and returns to its trigger on dismissal. |
| Context menu | Focus the trigger and press Shift+F10 | Actions are accessible from the keyboard. |
| Tabs | Arrow to a disabled tab | The tab can receive focus but cannot be activated. |
| Pagination | Try to move past either end | The page stays in range and keyboard focus remains available. |

### Run the browser audits

Install Google Chrome locally. The scripts build the package and use Playwright Core to exercise local fixtures in headless Chrome.

```sh
pnpm a11y
pnpm a11y Select DropdownMenu
pnpm contrast
```

The first command runs the suite in light and compact dark profiles. The second limits a run to named exports. The additional `Boundaries` fixture covers cases such as empty lists, overflowing tables and disabled controls.

The [accessibility runner](scripts/a11y.mjs) fails on reported axe violations, failed keyboard assertions or page errors. **Needs review** lists inconclusive checks. Inspect focus guards and complex backgrounds manually. The [contrast runner](scripts/contrast.mjs) samples rendered text in the default themes and fails on measured ratios below 4.5 to 1. Neither suite establishes screen-reader compatibility.

For a separate VoiceOver session, run the following and open the [keyboard fixture in Safari](http://127.0.0.1:4215/#VoiceOver).

```sh
pnpm --filter @vyksa/ui build
pnpm exec vite apps/playground/audit --host 127.0.0.1 --port 4215
```

## Development

### Workspace map

| Path | Responsibility |
| --- | --- |
| [packages/ui/src](packages/ui/src) | React components, CSS Modules, shared tokens and component tests |
| [packages/ui/README.md](packages/ui/README.md) | Short guide included in the packed library |
| [apps/playground/src](apps/playground/src) | Catalog, component previews, recipes, Desk and gallery |
| [apps/playground/audit](apps/playground/audit) | Dedicated browser fixtures, separate from the public playground |
| [scripts](scripts) | Reference generation, keyboard checks, axe scans and rendered contrast measurements |
| [pnpm-workspace.yaml](pnpm-workspace.yaml) | Workspace membership |
| [tsconfig.json](tsconfig.json) and [vitest.config.ts](vitest.config.ts) | Type checking and test configuration |

The [library build](packages/ui/vite.config.ts) emits ESM and CSS. TypeScript emits declarations alongside them. React, Base UI, React Aria Components, internationalized date utilities and Lucide are external to the library bundle. The [package manifest](packages/ui/package.json) distinguishes peers from runtime dependencies.

The [Pages workflow](.github/workflows/pages.yml) publishes `apps/playground/dist` after pushes to `main` that change files outside Markdown and `docs/`. You can also run it manually from GitHub Actions.

The [playground configuration](apps/playground/vite.config.ts) resolves the package to source during development. Production builds consume the distribution. This distinction matters when a new export works locally but is missing from a packed archive.

### Commands

Run commands from the repository root.

| Command | Result |
| --- | --- |
| `pnpm dev` | Start the playground with live source updates. |
| `pnpm reference` | Validate public documentation and regenerate the API data. |
| `pnpm check` | Run TypeScript without emitting files. |
| `pnpm test` | Run Vitest once in jsdom. |
| `pnpm exec vitest run --environment jsdom packages/ui/src/Overlays.test.tsx` | Run a single test file. |
| `pnpm --filter @vyksa/ui build` | Produce the library in `packages/ui/dist`. |
| `pnpm build` | Refresh the reference, build the library and produce `apps/playground/dist`. |
| `pnpm --filter playground exec vite preview` | Serve the built playground locally after a full build. |
| `pnpm a11y` | Run browser accessibility and interaction checks. |
| `pnpm contrast` | Measure rendered text contrast in Chrome. |

### Add a component

1. Implement the component in the relevant module under [packages/ui/src](packages/ui/src). Reuse the shared tokens and add tests for normal, disabled and boundary states where applicable.
2. Export the component and its public types through [index.tsx](packages/ui/src/index.tsx). Document every export with TSDoc and add an `@example` to each runtime export.
3. Register the component in [Catalog.tsx](apps/playground/src/Catalog.tsx). Include a preview that works at narrow widths and with keyboard input.
4. Add three exported functions to [Recipes.tsx](apps/playground/src/Recipes.tsx). Follow the pattern `ButtonExample1`, `ButtonExample2`, `ButtonExample3`. The playground displays the function source.
5. Run `pnpm reference`. The [generator](scripts/reference.mjs) reads the TypeScript exports and writes [reference.json](apps/playground/src/reference.json). Review the generated diff and include it with the change.
6. Run the checks below. Inspect the built playground, verify the examples and update the component directory. Describe the affected states and any manual checks in your pull request.

```sh
pnpm check
pnpm test
pnpm build
pnpm a11y
pnpm contrast
```

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Components render without styling | Import `@vyksa/ui/styles.css` once from an entry included in the page. Verify that your bundler loads CSS. |
| The app cannot resolve the package | Build `packages/ui` before packing it. Inspect the archive for `dist/index.js`, `dist/index.d.ts` and `dist/styles.css`. |
| The playground works but a consumer sees an older API | Rebuild, repack and update the consuming app's archive dependency. Development aliases read the source directly. |
| The local development server refuses connections | Start `pnpm dev` and use the exact host and port Vite prints. Preserve the hash fragment. |
| A date appears on the wrong day | Keep date-only values as local calendar strings and check for UTC conversions in the parent app. |
| Select cannot be opened | Inspect the items array. An empty list disables its trigger. |
| A controlled field ignores edits | Update its value in the matching change handler. Check the [state table](#choosing-who-owns-state) for callback names. |
| A toast never appears | Call `Toast.useManager()` inside a descendant of the mounted provider. |
| A popup uses a different theme | Apply the theme and density attributes on `html` so portaled content inherits them. |
| The API page is stale or generation fails | Check public TSDoc and `@example` tags, run `pnpm reference` and inspect the generated data. |
| Browser checks cannot launch | Verify that Google Chrome is installed and the process can start a loopback server. |

When reporting a problem, include the component name, a minimal TSX reproduction, browser and OS, React version, theme, density and the exact steps that produced the issue. For focus problems, include the starting element and key sequence.
