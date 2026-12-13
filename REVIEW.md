# Vyksa UI 0.1.0 review

## Component accessibility

The browser suite discovers the exports in the production package. Each component starts with its three public recipes rendered together. It runs in two Chrome profiles, light at 1120 pixels and compact dark at 360 pixels with reduced motion. The extra fixture covers disabled controls, missing images, an overflowing table, empty data, progress endpoints, required fields and urgent notifications.

| Area | States and interactions checked | Changes |
| --- | --- | --- |
| Select and menus | Open, navigate, commit, dismiss, disabled options, Tab and Shift+Tab on Select and DropdownMenu, keyboard and right-click ContextMenu | Select options follow the trigger in DOM order. Select disables the trigger while its item array is empty. Popup regions have names. ContextMenu accepts Shift+F10 and the Context Menu key. |
| Dialog, Drawer, Popover, CommandPalette | Focus entry, modal tab cycling, toggles, filtered and empty command lists, dismiss and restore focus | Added a visible outline for the active command and keyboard menu items. Empty command and combobox searches announce a status and collapse the listbox until matches return. |
| Toast and Tooltip | Hover, keyboard focus, Escape, persistent and urgent messages, dismiss, stacked actions | The tooltip description stays mounted for closed triggers and appears inside a named region when open. Unexpanded toast dismiss controls and urgent notifications stay exposed to assistive technology. |
| Navigation and tables | Active links, pagination boundaries, sorting both ways, filtering, empty rows, tab changes and keyboard scrolling | Pagination keeps keyboard focus at both ends and rejects unavailable actions. Overflowing tables gain a named, focusable scroll container. Disabled tabs remain discoverable with arrow keys and reject activation. |
| Accordion | Single, multiple and initially open panels | Use `headingLevel` to fit the surrounding hierarchy. Default changed from h3 to h2. Examples use distinct panel names. |
| Calendar, date ranges and time | Selected days, month navigation, partial ranges, field edits and required errors | Dark selected dates now use the same orange as light mode. Disabled labels remain readable. |
| Buttons, switches and fields | Hover, pressed, checked, mixed, read-only, disabled, edited, cleared and invalid examples | Reduced the highlight on primary buttons and improved disabled text and forced-color indicators. |

### Interpreting the results

A scan covers one page state, often containing multiple variants. The suite exercises the states above. Arbitrary application content, every combination of props, native file and color chooser windows, and real screen-reader announcements are outside the automated coverage.

Base UI uses hidden focus guards to move focus between a menu or popover and its trigger. The keyboard guards retain their tab stops and have no pointer hit area. axe can mark `aria-hidden-focus` inconclusive on these nodes. The suite separately checks forward and backward Tab destinations, Escape and focus return. A separate keyboard pass through the production examples reached the final code block on every page in 521 Tab presses without landing on hidden content. Programmatically focusing individual hidden guards out of sequence can land on the document body. Normal Tab navigation through those menus and popovers reached the intended controls. No axe rule is disabled. Verify focus announcements with VoiceOver and NVDA before relying on this behavior in a new browser.

Gradients, overlays and partially transparent backgrounds can make automated contrast calculations inconclusive. White on the default accent measures about 4.83 to 1, up from 4.33 to 1 in dark mode. Check custom tokens separately.

## Rendered contrast follow-up

The [contrast runner](scripts/contrast.mjs) took three in-memory screenshots of each state in Chrome. Transparent glyphs expose the actual composited background. Black and white glyphs identify where text falls. The runner compares the computed foreground, adjusted for brightness and opacity, against those background pixels. The minimum uses the unrounded ratio. This avoids counting antialiased edge pixels as the intended foreground.

The dark Select placeholder was 3.86 to 1 on the raised gradient. Its brighter text now measures 5.01 to 1. Two disabled labels in the light theme measured 3.22 to 1. The checkbox and switch now dim the control itself and retain readable labels. The lowest measured contrast in the follow-up was 4.535 to 1 on a pressed primary button. All 308 sampled text runs passed. Tooltip checks included solid white, black and striped backdrops.

The runner covers 15 fixture pages, including the additional boundary cases. It samples visible text, excludes disabled control internals and does not check every possible host background, icon, animation frame or custom theme.

## Safari and VoiceOver follow-up

Safari exposed the dialog, drawer, command palette, dropdown, popover and context menu content, and keyboard dismissal returned focus to their launchers. Filtering the City field for `po` exposed Porto. Clicking Commands and then pressing Escape initially returned focus to the document or a previous control. The examples now focus the launcher before opening the controlled palette. The same Safari check returned to Commands after the fix.

After the welcome prompt was dismissed, I listened to macOS VoiceOver in foreground Safari on the [combined fixture](http://127.0.0.1:4215/#VoiceOver). The checks used keyboard navigation, including Option+Tab for Safari’s full button sequence, and compared speech with Safari’s focused accessibility element.

| Component | Observed VoiceOver feedback |
| --- | --- |
| Dialog | Settings web dialog, Sync calendar unchecked checkbox, Done, then Sync calendar again on Tab. Escape returned to Settings. |
| Drawer | Notifications web dialog, Daily alerts off switch and Done. Shift+Tab wrapped from the switch to Done. Escape returned to Notifications. |
| CommandPalette | Commands web dialog, New task selected, then Settings selected, two of three. Escape returned to Commands. |
| DropdownMenu | Copy and Open were announced as selected menu items. Tab moved to About. Shift+Tab and Escape returned to Options in separate passes. |
| Popover | About web dialog and Done. Escape and Shift+Tab returned to About. Reverse navigation then reached Options. |
| ContextMenu | The trigger announced the Shift+F10 shortcut. Arrow Down announced Copy as selected. Escape returned to the trigger and Option+Tab reached City. |

No hidden guard was announced as a stop in the tested keyboard paths. This verifies spoken feedback following keyboard focus on this Mac. Independent VoiceOver cursor traversal, other browser and screen-reader combinations, and NVDA remain outside this result.

## Resolved combobox finding

In Chrome, filtering [Combobox](http://localhost:5173/#Combobox) with `Po` reproduced three axe findings before the fix. Base UI's popup focus manager hid surrounding content even when the input stayed outside the popup. This triggered `aria-hidden-focus`, `page-has-heading-one` and `region`. Tab still reached Copy in the original reproduction.

The component now renders its listbox in a named, nonmodal region using the existing Base UI positioner. Focus stays on the input during keyboard navigation. The list becomes inert on dismissal and unmounts after the exit transition.

The same scan returned zero findings after the change, including with no matches. Chrome exposed the heading, City input, listbox and Porto option together in its accessibility tree. Tab, Shift+Tab, Escape, Enter, pointer selection, emulated touch and rapid reopening passed. No axe rules were suppressed.

VoiceOver in Safari announced Porto as one of one after typing `po` and pressing Arrow Down. Escape collapsed the list with focus in City. Typing `zzz` announced No results. Replacing the query with `po`, pressing Arrow Down and Return selected Porto. Option+Tab reached After on the combined fixture.

## Changes made during review

- Adjusted small-screen sizing, focus access to scrollable content, landmark names, control labels and contrast.
- Corrected controlled selection behavior and separated calendar dates from UTC timestamps.
- Protected unreadable Journal data from overwrites. Failed writes leave text on screen with a warning and subsequent edits retry saving.
- Added documentation checks and coverage for the catalog so new exports cannot silently miss examples.

## Verification

- The final `pnpm a11y` run completed 474 whole-page axe scans with zero violations or interaction failures. Two rule groups still request manual review, as described above.
- axe flagged focus guards for review in CommandPalette, ContextMenu, Dialog, Drawer, DropdownMenu and Popover. Contrast review covers Button, ButtonGroup, Combobox, CommandPalette, Dialog, Drawer, DropdownMenu, Popover, ScrollArea, SegmentedControl, Select, Toast, Toggle, Tooltip and the additional fixtures.
- Separate playground checks covered Preview, Examples and API for each of the 51 components. All 153 recipes were also scanned under emulated forced colors. A 375-pixel Chrome touch simulation exercised Select, DropdownMenu, Dialog, Drawer, Popover, Switch, Checkbox, Toggle, Accordion, DatePicker, DateRangePicker and Toast.

- TypeScript, production build and 98 Vitest tests passed. Catalog tests compare exported names with the reference and render all 153 recipes on the server.
- In a separate React 19 project, installed the archive and type-checked the README example, recipes and ten sample apps under strict TypeScript.
- Ran the ten workflows in the README in headless Chrome against the production build. Pulse playback controls were tested without evaluating audible quality.
- Checked layouts at 320 CSS pixels and ran axe on the example tabs, main screens, app starting states and selected open controls. Browser checks were separate from the Vitest suite. The separate Safari checks below cover a subset of interactions. Physical mobile devices were not verified.
