import { useText } from "./language";
import { useState } from "react";
import { Check, Plus, X } from "lucide-react";
import {
  I18nProvider,
  Calendar,
  DatePicker,
  TimePicker,
  DateRangePicker,
  Field,
  RadioGroup,
  Combobox,
  FileUpload,
  ColorPicker,
  Input,
  Textarea,
  Checkbox,
  Switch,
  Slider,
  Select,
  SegmentedControl,
  Button,
  IconButton,
  ButtonGroup,
  Toggle,
  Tabs,
  Breadcrumbs,
  Pagination,
  Sidebar,
  NavigationMenu,
  CommandPalette,
  Dialog,
  Drawer,
  Popover,
  DropdownMenu,
  ContextMenu,
  Tooltip,
  Toast,
  Table,
  DataTable,
  Card,
  Avatar,
  Badge,
  Accordion,
  Alert,
  Progress,
  Spinner,
  Skeleton,
  EmptyState,
  Stack,
  Flex,
  Grid,
  Container,
  Separator,
  ScrollArea,
  Text,
} from "@vyksa/ui";

export function CalendarExample1() {
  const t = useText();
  return <Calendar label={t("Choose a day")} />;
}

export function CalendarExample2() {
  const t = useText();
  return (
    <Calendar
      label={t("Departure")}
      defaultValue="2026-07-14"
      min="2026-07-01"
      max="2026-07-31"
    />
  );
}

export function CalendarExample3() {
  const t = useText();
  const [day, set] = useState<string | null>(null);
  return (
    <Stack>
      <Calendar label={t("Plan")} value={day} onValueChange={set} />
      <Text>{day ?? t("Pick a day")}</Text>
    </Stack>
  );
}

export function DatePickerExample1() {
  const t = useText();
  return <DatePicker label={t("Due date")} defaultValue="2026-12-18" />;
}

export function DatePickerExample2() {
  const t = useText();
  return (
    <DatePicker
      label={t("First session")}
      name="start"
      min="2027-01-01"
      required
    />
  );
}

export function DatePickerExample3() {
  const t = useText();
  return <DatePicker label={t("Issued")} disabled defaultValue="2026-08-03" />;
}

export function TimePickerExample1() {
  const t = useText();
  return <TimePicker label={t("Wake up")} defaultValue="07:30" />;
}

export function TimePickerExample2() {
  const t = useText();
  return <TimePicker label={t("Dinner")} hourCycle={12} defaultValue="19:00" />;
}

export function TimePickerExample3() {
  const t = useText();
  const [time, set] = useState<string | null>("14:00");
  return (
    <Stack>
      <TimePicker label={t("Meet")} value={time} onValueChange={set} />
      <Badge>{time ?? t("TBD")}</Badge>
    </Stack>
  );
}

export function DateRangePickerExample1() {
  const t = useText();
  return (
    <DateRangePicker
      label={t("Stay")}
      defaultValue={{ start: "2027-02-05", end: "2027-02-12" }}
    />
  );
}

export function DateRangePickerExample2() {
  const t = useText();
  return (
    <DateRangePicker
      label={t("Holiday")}
      startName="from"
      endName="to"
      required
    />
  );
}

export function DateRangePickerExample3() {
  const t = useText();
  return (
    <DateRangePicker
      label={t("August only")}
      min="2027-08-01"
      max="2027-08-31"
    />
  );
}

export function FieldExample1() {
  const t = useText();
  return (
    <Field label={t("Email")} hint={t("For reminders")}>
      <Input type="email" placeholder="you@example.com" />
    </Field>
  );
}

export function FieldExample2() {
  const t = useText();
  return (
    <Field label={t("Task")} error={t("Enter a task")}>
      <Input required />
    </Field>
  );
}

export function FieldExample3() {
  const t = useText();
  return (
    <Field label={t("Notes")}>
      <Textarea rows={2} />
    </Field>
  );
}

export function RadioGroupExample1() {
  const t = useText();
  return (
    <RadioGroup
      label={t("Plan")}
      items={[
        { value: "m", label: t("Monthly") },
        { value: "y", label: t("Yearly") },
      ]}
      defaultValue="m"
    />
  );
}

export function RadioGroupExample2() {
  const t = useText();
  return (
    <RadioGroup
      name="format"
      label={t("Export")}
      items={[
        { value: "csv", label: "CSV" },
        { value: "pdf", label: "PDF", disabled: true },
      ]}
    />
  );
}

export function RadioGroupExample3() {
  const t = useText();
  return (
    <RadioGroup
      label={t("Mode")}
      items={[{ label: t("Personal"), value: "me" }]}
      disabled
      defaultValue="me"
    />
  );
}

export function ComboboxExample1() {
  const t = useText();
  return (
    <Combobox
      label={t("City")}
      items={[t("Paris"), t("Porto"), t("Seoul"), t("Vienna")]}
      placeholder={t("Search cities")}
    />
  );
}

export function ComboboxExample2() {
  const t = useText();
  return (
    <Combobox
      label={t("Tag")}
      items={[t("Design"), t("Home"), t("Work")]}
      defaultValue={t("Home")}
    />
  );
}

export function ComboboxExample3() {
  const t = useText();
  return (
    <Combobox
      name="currency"
      label={t("Currency")}
      required
      items={["EUR", "USD", "GBP"]}
    />
  );
}

export function FileUploadExample1() {
  const t = useText();
  return <FileUpload label={t("Add a photo")} accept="image/*" />;
}

export function FileUploadExample2() {
  const t = useText();
  return <FileUpload label={t("Receipts")} accept=".pdf,.jpg" multiple />;
}

export function FileUploadExample3() {
  const t = useText();
  const [count, set] = useState(0);
  return (
    <FileUpload
      label={t("Files selected: ") + count}
      multiple
      onFiles={(files) => set(files.length)}
    />
  );
}

export function ColorPickerExample1() {
  const t = useText();
  return <ColorPicker label={t("Accent")} />;
}

export function ColorPickerExample2() {
  const t = useText();
  return <ColorPicker label={t("Ink")} defaultValue="#16445c" disabled />;
}

export function ColorPickerExample3() {
  const t = useText();
  const [color, set] = useState("#36936d");
  return (
    <Stack>
      <ColorPicker label={t("Sample")} value={color} onValueChange={set} />
      <div style={{ background: color, height: 45, borderRadius: 8 }} />
    </Stack>
  );
}

export function InputExample1() {
  const t = useText();
  return (
    <Input aria-label={t("Search")} type="search" placeholder={t("Search")} />
  );
}

export function InputExample2() {
  const t = useText();
  return <Input aria-label={t("Amount")} type="number" step=".01" min="0" />;
}

export function InputExample3() {
  const t = useText();
  return <Input aria-label={t("Identifier")} readOnly value="VK-026" />;
}

export function TextareaExample1() {
  const t = useText();
  return <Textarea aria-label={t("Notes")} rows={3} />;
}

export function TextareaExample2() {
  const t = useText();
  return (
    <Textarea
      aria-label={t("Bio")}
      placeholder={t("About you")}
      maxLength={100}
    />
  );
}

export function TextareaExample3() {
  const t = useText();
  return (
    <Textarea aria-label={t("Read only")} readOnly value={t("Saved draft")} />
  );
}

export function CheckboxExample1() {
  const t = useText();
  return <Checkbox defaultChecked>{t("Review budget")}</Checkbox>;
}

export function CheckboxExample2() {
  const t = useText();
  return <Checkbox indeterminate>{t("Some items")}</Checkbox>;
}

export function CheckboxExample3() {
  const t = useText();
  return <Checkbox disabled>{t("Archived")}</Checkbox>;
}

export function SwitchExample1() {
  const t = useText();
  return <Switch>{t("Daily reminders")}</Switch>;
}

export function SwitchExample2() {
  const t = useText();
  return (
    <Switch disabled defaultChecked>
      {t("Locked")}
    </Switch>
  );
}

export function SwitchExample3() {
  const t = useText();
  const [active, set] = useState(true);
  return (
    <Switch checked={active} onCheckedChange={set}>
      {active ? t("Enabled") : t("Disabled")}
    </Switch>
  );
}

export function SliderExample1() {
  const t = useText();
  return <Slider label={t("Volume")} defaultValue={40} unit="%" />;
}

export function SliderExample2() {
  const t = useText();
  return (
    <Slider
      label={t("Exposure")}
      min={-2}
      max={2}
      step={0.25}
      defaultValue={0}
    />
  );
}

export function SliderExample3() {
  const t = useText();
  return (
    <Slider
      label={t("Budget")}
      marks={false}
      min={0}
      max={500}
      defaultValue={350}
    />
  );
}

export function SelectExample1() {
  const t = useText();
  return (
    <Select
      label={t("List")}
      items={[
        { value: "work", label: t("Work") },
        { value: "home", label: t("Home") },
      ]}
    />
  );
}

export function SelectExample2() {
  const t = useText();
  return (
    <Select
      label={t("Color")}
      defaultValue="rust"
      items={[
        { label: t("Rust"), value: "rust" },
        { label: t("Mint"), value: "mint", disabled: true },
      ]}
    />
  );
}

export function SelectExample3() {
  const t = useText();
  return (
    <Select
      label={t("Size")}
      disabled
      placeholder={t("Unavailable")}
      items={[]}
    />
  );
}

export function SegmentedControlExample1() {
  const t = useText();
  return (
    <SegmentedControl
      label={t("View")}
      items={[
        { value: "day", label: t("Day") },
        { value: "week", label: t("Week") },
      ]}
    />
  );
}

export function SegmentedControlExample2() {
  const t = useText();
  return (
    <SegmentedControl
      label={t("Scale")}
      defaultValue="m"
      items={["s", "m", "l"].map((value) => ({
        label: value.toUpperCase(),
        value,
      }))}
    />
  );
}

export function SegmentedControlExample3() {
  const t = useText();
  return (
    <SegmentedControl
      label={t("Plan")}
      items={[
        { value: "free", label: t("Free") },
        { value: "team", label: t("Team"), disabled: true },
      ]}
    />
  );
}

export function ButtonExample1() {
  const t = useText();
  return <Button>{t("Save changes")}</Button>;
}

export function ButtonExample2() {
  const t = useText();
  return (
    <Button variant="danger" size="sm">
      {t("Remove")}
    </Button>
  );
}

export function ButtonExample3() {
  const t = useText();
  const [n, set] = useState(0);
  return (
    <Button onClick={() => set(n + 1)}>
      {t("Count")} {n}
    </Button>
  );
}

export function IconButtonExample1() {
  const t = useText();
  return (
    <IconButton aria-label={t("Create")}>
      <Plus />
    </IconButton>
  );
}

export function IconButtonExample2() {
  const t = useText();
  return (
    <IconButton size="lg" variant="primary" aria-label={t("Save")}>
      <Check />
    </IconButton>
  );
}

export function IconButtonExample3() {
  const t = useText();
  return (
    <IconButton aria-label={t("Close")} variant="ghost">
      <X />
    </IconButton>
  );
}

export function ButtonGroupExample1() {
  const t = useText();
  return (
    <ButtonGroup label={t("Editing")}>
      <Button variant="secondary">{t("Cancel")}</Button>
      <Button>{t("Save")}</Button>
    </ButtonGroup>
  );
}

export function ButtonGroupExample2() {
  const t = useText();
  return (
    <ButtonGroup label={t("Tools")}>
      <Toggle>{t("Bold")}</Toggle>
      <Toggle>{t("Italic")}</Toggle>
    </ButtonGroup>
  );
}

export function ButtonGroupExample3() {
  const t = useText();
  return (
    <ButtonGroup label={t("Actions")}>
      <IconButton aria-label={t("Add")}>
        <Plus />
      </IconButton>
      <IconButton aria-label={t("Remove")}>
        <X />
      </IconButton>
    </ButtonGroup>
  );
}

export function ToggleExample1() {
  const t = useText();
  return <Toggle>{t("Pin to top")}</Toggle>;
}

export function ToggleExample2() {
  const t = useText();
  return <Toggle defaultPressed>{t("Bold")}</Toggle>;
}

export function ToggleExample3() {
  const t = useText();
  const [on, set] = useState(false);
  return (
    <Toggle pressed={on} onPressedChange={set}>
      {t("Focus")} {on ? t("on") : t("off")}
    </Toggle>
  );
}

export function TabsExample1() {
  const t = useText();
  return (
    <Tabs
      label={t("Tasks")}
      defaultValue="work"
      items={[
        { value: "work", label: t("Work") },
        { value: "home", label: t("Home") },
        { value: "all", label: t("All") },
      ].map(({ value, label }) => ({
        value,
        label,
        content: t("Tasks: ") + label,
      }))}
    />
  );
}

export function TabsExample2() {
  const t = useText();
  return (
    <Tabs
      label={t("Tasks")}
      defaultValue="home"
      items={[
        { value: "work", label: t("Work") },
        { value: "home", label: t("Home") },
        { value: "all", label: t("All") },
      ].map(({ value, label }) => ({
        value,
        label,
        content: t("Tasks: ") + label,
      }))}
    />
  );
}

export function TabsExample3() {
  const t = useText();
  return (
    <Tabs
      label={t("Tasks")}
      defaultValue="all"
      items={[
        { value: "work", label: t("Work") },
        { value: "home", label: t("Home") },
        { value: "all", label: t("All") },
      ].map(({ value, label }) => ({
        value,
        label,
        content: t("Tasks: ") + label,
      }))}
    />
  );
}

export function BreadcrumbsExample1() {
  const t = useText();
  return (
    <Breadcrumbs
      label={t("Path 1")}
      items={[
        { href: "#Desk", label: t("Desk") },
        { href: "#Overview", label: t("Overview") },
        { href: "#Examples", label: t("Examples") },
      ]}
    />
  );
}

export function BreadcrumbsExample2() {
  const t = useText();
  return (
    <Breadcrumbs
      label={t("Path 2")}
      items={[
        { href: "#Overview", label: t("Overview") },
        { href: "#Examples", label: t("Examples") },
      ]}
    />
  );
}

export function BreadcrumbsExample3() {
  const t = useText();
  return (
    <Breadcrumbs
      label={t("Path 3")}
      items={[{ href: "#Examples", label: t("Examples") }]}
    />
  );
}

export function PaginationExample1() {
  const t = useText();
  const [page, set] = useState(1);
  return (
    <Pagination label={t("Pages 1")} page={page} pages={6} onPageChange={set} />
  );
}

export function PaginationExample2() {
  const t = useText();
  const [page, set] = useState(3);
  return (
    <Pagination label={t("Pages 2")} page={page} pages={6} onPageChange={set} />
  );
}

export function PaginationExample3() {
  const t = useText();
  const [page, set] = useState(6);
  return (
    <Pagination label={t("Pages 3")} page={page} pages={6} onPageChange={set} />
  );
}

export function SidebarExample1() {
  const t = useText();
  return (
    <Sidebar
      label={t("Side links 1")}
      current="#Desk"
      items={[
        { href: "#Desk", label: t("Desk") },
        { href: "#Overview", label: t("Overview") },
        { href: "#Examples", label: t("Examples") },
      ]}
    />
  );
}

export function SidebarExample2() {
  const t = useText();
  return (
    <Sidebar
      label={t("Side links 2")}
      current="#Overview"
      items={[
        { href: "#Overview", label: t("Overview") },
        { href: "#Examples", label: t("Examples") },
      ]}
    />
  );
}

export function SidebarExample3() {
  const t = useText();
  return (
    <Sidebar
      label={t("Side links 3")}
      current="#Examples"
      items={[{ href: "#Examples", label: t("Examples") }]}
    />
  );
}

export function NavigationMenuExample1() {
  const t = useText();
  return (
    <NavigationMenu
      label={t("Destinations 1")}
      current="#Desk"
      items={[
        { href: "#Desk", label: t("Desk") },
        { href: "#Overview", label: t("Overview") },
        { href: "#Examples", label: t("Examples") },
      ]}
    />
  );
}

export function NavigationMenuExample2() {
  const t = useText();
  return (
    <NavigationMenu
      label={t("Destinations 2")}
      current="#Overview"
      items={[
        { href: "#Overview", label: t("Overview") },
        { href: "#Examples", label: t("Examples") },
      ]}
    />
  );
}

export function NavigationMenuExample3() {
  const t = useText();
  return (
    <NavigationMenu
      label={t("Destinations 3")}
      current="#Examples"
      items={[{ href: "#Examples", label: t("Examples") }]}
    />
  );
}

export function CommandPaletteExample1() {
  const t = useText();
  const [open, show] = useState(false);
  const [label, set] = useState("");
  return (
    <>
      <Button
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          show(true);
        }}
      >
        {label || t("Commands")}
      </Button>
      <CommandPalette
        open={open}
        onOpenChange={show}
        commands={[t("New task"), t("Settings"), t("Search")].map((label) => ({
          label,
          run: () => set(label),
        }))}
      />
    </>
  );
}

export function CommandPaletteExample2() {
  const t = useText();
  const [open, show] = useState(false);
  const [label, set] = useState("");
  return (
    <>
      <Button
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          show(true);
        }}
      >
        {label || t("Commands")}
      </Button>
      <CommandPalette
        open={open}
        onOpenChange={show}
        commands={[t("Open calendar"), t("Settings"), t("Search")].map(
          (label) => ({
            label,
            run: () => set(label),
          }),
        )}
      />
    </>
  );
}

export function CommandPaletteExample3() {
  const t = useText();
  const [open, show] = useState(false);
  const [label, set] = useState("");
  return (
    <>
      <Button
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          show(true);
        }}
      >
        {label || t("Commands")}
      </Button>
      <CommandPalette
        open={open}
        onOpenChange={show}
        commands={[t("Archive list"), t("Settings"), t("Search")].map(
          (label) => ({
            label,
            run: () => set(label),
          }),
        )}
      />
    </>
  );
}

export function DialogExample1() {
  const t = useText();
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>{t("Settings")}</Button>} />
      <Dialog.Content>
        <Stack>
          <Dialog.Title>{t("Settings")}</Dialog.Title>
          <Checkbox>{t("Sync calendar")}</Checkbox>
          <Dialog.Close render={<Button>{t("Done")}</Button>} />
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export function DialogExample2() {
  const t = useText();
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>{t("Notifications")}</Button>} />
      <Dialog.Content>
        <Stack>
          <Dialog.Title>{t("Notifications")}</Dialog.Title>
          <Switch>{t("Daily alerts")}</Switch>
          <Dialog.Close render={<Button>{t("Done")}</Button>} />
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export function DialogExample3() {
  const t = useText();
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>{t("About")}</Button>} />
      <Dialog.Content>
        <Stack>
          <Dialog.Title>{t("About")}</Dialog.Title>
          <Dialog.Description>{t("Built with Vyksa UI.")}</Dialog.Description>
          <Dialog.Close render={<Button>{t("Done")}</Button>} />
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export function DrawerExample1() {
  const t = useText();
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button>{t("Settings")}</Button>} />
      <Drawer.Content side="right">
        <Stack>
          <Drawer.Title>{t("Settings")}</Drawer.Title>
          <Checkbox>{t("Sync calendar")}</Checkbox>
          <Drawer.Close render={<Button>{t("Done")}</Button>} />
        </Stack>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export function DrawerExample2() {
  const t = useText();
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button>{t("Notifications")}</Button>} />
      <Drawer.Content side="left">
        <Stack>
          <Drawer.Title>{t("Notifications")}</Drawer.Title>
          <Switch>{t("Daily alerts")}</Switch>
          <Drawer.Close render={<Button>{t("Done")}</Button>} />
        </Stack>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export function DrawerExample3() {
  const t = useText();
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button>{t("About")}</Button>} />
      <Drawer.Content side="bottom">
        <Stack>
          <Drawer.Title>{t("About")}</Drawer.Title>
          <Drawer.Description>{t("Built with Vyksa UI.")}</Drawer.Description>
          <Drawer.Close render={<Button>{t("Done")}</Button>} />
        </Stack>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export function PopoverExample1() {
  const t = useText();
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button>{t("Settings")}</Button>} />
      <Popover.Content side="bottom">
        <Stack>
          <Popover.Title>{t("Settings")}</Popover.Title>
          <Checkbox>{t("Sync calendar")}</Checkbox>
          <Popover.Close render={<Button>{t("Done")}</Button>} />
        </Stack>
      </Popover.Content>
    </Popover.Root>
  );
}

export function PopoverExample2() {
  const t = useText();
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button>{t("Notifications")}</Button>} />
      <Popover.Content side="top">
        <Stack>
          <Popover.Title>{t("Notifications")}</Popover.Title>
          <Switch>{t("Daily alerts")}</Switch>
          <Popover.Close render={<Button>{t("Done")}</Button>} />
        </Stack>
      </Popover.Content>
    </Popover.Root>
  );
}

export function PopoverExample3() {
  const t = useText();
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button>{t("About")}</Button>} />
      <Popover.Content side="right">
        <Stack>
          <Popover.Title>{t("About")}</Popover.Title>
          <Popover.Description>{t("Built with Vyksa UI.")}</Popover.Description>
          <Popover.Close render={<Button>{t("Done")}</Button>} />
        </Stack>
      </Popover.Content>
    </Popover.Root>
  );
}

export function DropdownMenuExample1() {
  const t = useText();
  const [last, set] = useState("");
  return (
    <Stack>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<Button>{t("Options")}</Button>} />
        <DropdownMenu.Content>
          <DropdownMenu.Item onClick={() => set(t("Copied"))}>
            {t("Copy")}
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item onClick={() => set(t("Open"))}>
            {t("Open")}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <Text variant="caption">{last || t("Choose an action")}</Text>
    </Stack>
  );
}

export function DropdownMenuExample2() {
  const t = useText();
  const [last, set] = useState("");
  return (
    <Stack>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<Button>{t("Options")}</Button>} />
        <DropdownMenu.Content>
          <DropdownMenu.Item onClick={() => set(t("Copied"))}>
            {t("Copy")}
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item disabled onClick={() => set(t("Archive"))}>
            {t("Archive")}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <Text variant="caption">{last || t("Choose an action")}</Text>
    </Stack>
  );
}

export function DropdownMenuExample3() {
  const t = useText();
  const [last, set] = useState("");
  return (
    <Stack>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<Button>{t("Options")}</Button>} />
        <DropdownMenu.Content>
          <DropdownMenu.Item onClick={() => set(t("Copied"))}>
            {t("Copy")}
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item tone="danger" onClick={() => set(t("Delete"))}>
            {t("Delete")}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <Text variant="caption">{last || t("Choose an action")}</Text>
    </Stack>
  );
}

export function ContextMenuExample1() {
  const t = useText();
  const [last, set] = useState("");
  return (
    <Stack>
      <ContextMenu.Root>
        <ContextMenu.Trigger
          tabIndex={0}
          style={{ padding: 14, border: "1px dashed", borderRadius: 8 }}
        >
          {t("Right-click or press Shift + F10")}
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item onClick={() => set(t("Copied"))}>
            {t("Copy")}
          </ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.Item onClick={() => set(t("Open"))}>
            {t("Open")}
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <Text variant="caption">{last || t("Choose an action")}</Text>
    </Stack>
  );
}

export function ContextMenuExample2() {
  const t = useText();
  const [last, set] = useState("");
  return (
    <Stack>
      <ContextMenu.Root>
        <ContextMenu.Trigger
          tabIndex={0}
          style={{ padding: 14, border: "1px dashed", borderRadius: 8 }}
        >
          {t("Right-click or press Shift + F10")}
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item onClick={() => set(t("Copied"))}>
            {t("Copy")}
          </ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.Item disabled onClick={() => set(t("Archive"))}>
            {t("Archive")}
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <Text variant="caption">{last || t("Choose an action")}</Text>
    </Stack>
  );
}

export function ContextMenuExample3() {
  const t = useText();
  const [last, set] = useState("");
  return (
    <Stack>
      <ContextMenu.Root>
        <ContextMenu.Trigger
          tabIndex={0}
          style={{ padding: 14, border: "1px dashed", borderRadius: 8 }}
        >
          {t("Right-click or press Shift + F10")}
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item onClick={() => set(t("Copied"))}>
            {t("Copy")}
          </ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.Item tone="danger" onClick={() => set(t("Delete"))}>
            {t("Delete")}
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <Text variant="caption">{last || t("Choose an action")}</Text>
    </Stack>
  );
}

export function TooltipExample1() {
  const t = useText();
  return (
    <Tooltip content={t("Create task")} side="top">
      <IconButton aria-label={t("Create task")}>
        <Plus />
      </IconButton>
    </Tooltip>
  );
}

export function TooltipExample2() {
  const t = useText();
  return (
    <Tooltip content={t("Create task")} side="bottom">
      <IconButton aria-label={t("Create task")}>
        <Plus />
      </IconButton>
    </Tooltip>
  );
}

export function TooltipExample3() {
  const t = useText();
  return (
    <Tooltip content={t("Create task")} side="right">
      <IconButton aria-label={t("Create task")}>
        <Plus />
      </IconButton>
    </Tooltip>
  );
}

export function ToastExample1() {
  const t = useText();
  function Trigger() {
    const t = useText();
    const { add } = Toast.useManager();
    return (
      <Button onClick={() => add({ title: t("Saved") })}>
        {t("Show toast")}
      </Button>
    );
  }
  return (
    <Toast.Provider label={t("Notifications 1")}>
      <Trigger />
    </Toast.Provider>
  );
}

export function ToastExample2() {
  const t = useText();
  function Trigger() {
    const t = useText();
    const { add } = Toast.useManager();
    return (
      <Button
        onClick={() =>
          add({ title: t("Imported"), description: t("12 new entries") })
        }
      >
        {t("Show toast")}
      </Button>
    );
  }
  return (
    <Toast.Provider label={t("Notifications 2")}>
      <Trigger />
    </Toast.Provider>
  );
}

export function ToastExample3() {
  const t = useText();
  function Trigger() {
    const t = useText();
    const { add } = Toast.useManager();
    return (
      <Button onClick={() => add({ title: t("Pinned"), timeout: 0 })}>
        {t("Show toast")}
      </Button>
    );
  }
  return (
    <Toast.Provider label={t("Notifications 3")}>
      <Trigger />
    </Toast.Provider>
  );
}

export function TableExample1() {
  const t = useText();
  return (
    <Table aria-label={t("Books")}>
      <thead>
        <tr>
          <th>{t("Books")}</th>
          <th>{t("Total")}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{t("This week")}</td>
          <td>12</td>
        </tr>
        <tr>
          <td>{t("Last week")}</td>
          <td>9</td>
        </tr>
      </tbody>
    </Table>
  );
}

export function TableExample2() {
  const t = useText();
  return (
    <Table aria-label={t("Expenses")}>
      <thead>
        <tr>
          <th>{t("Expenses")}</th>
          <th>{t("Total")}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{t("This week")}</td>
          <td>13</td>
        </tr>
        <tr>
          <td>{t("Last week")}</td>
          <td>10</td>
        </tr>
      </tbody>
    </Table>
  );
}

export function TableExample3() {
  const t = useText();
  return (
    <Table aria-label={t("Projects")}>
      <thead>
        <tr>
          <th>{t("Projects")}</th>
          <th>{t("Total")}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{t("This week")}</td>
          <td>14</td>
        </tr>
        <tr>
          <td>{t("Last week")}</td>
          <td>11</td>
        </tr>
      </tbody>
    </Table>
  );
}

export function DataTableExample1() {
  const t = useText();
  return (
    <DataTable
      label={t("Materials")}
      pageSize={2}
      rows={[
        { name: t("Paper"), qty: 8 },
        { name: t("Ink"), qty: 14 },
        { name: t("Tape"), qty: 6 },
        { name: t("Pens"), qty: 21 },
      ]}
      rowKey={(r) => r.name}
      columns={[
        { label: t("Item"), value: (r) => r.name },
        { label: t("Stock"), value: (r) => r.qty },
      ]}
    />
  );
}

export function DataTableExample2() {
  const t = useText();
  return (
    <DataTable
      label={t("Inventory")}
      pageSize={3}
      rows={[
        { name: t("Paper"), qty: 8 },
        { name: t("Ink"), qty: 14 },
        { name: t("Tape"), qty: 6 },
        { name: t("Pens"), qty: 21 },
      ]}
      rowKey={(r) => r.name}
      columns={[
        { label: t("Item"), value: (r) => r.name },
        { label: t("Stock"), value: (r) => r.qty },
      ]}
    />
  );
}

export function DataTableExample3() {
  const t = useText();
  return (
    <DataTable
      label={t("Stock")}
      pageSize={5}
      rows={[
        { name: t("Paper"), qty: 8 },
        { name: t("Ink"), qty: 14 },
        { name: t("Tape"), qty: 6 },
        { name: t("Pens"), qty: 21 },
      ]}
      rowKey={(r) => r.name}
      columns={[
        { label: t("Item"), value: (r) => r.name },
        { label: t("Stock"), value: (r) => r.qty },
      ]}
    />
  );
}

export function CardExample1() {
  const t = useText();
  return <Card>{t("Saved to drafts")}</Card>;
}

export function CardExample2() {
  const t = useText();
  return (
    <Card>
      <Stack>
        <Text variant="caption">{t("Remaining")}</Text>
        <Text variant="number">$842</Text>
      </Stack>
    </Card>
  );
}

export function CardExample3() {
  const t = useText();
  return (
    <Card>
      <Switch>{t("Show previews")}</Switch>
    </Card>
  );
}

export function AvatarExample1() {
  const t = useText();
  return <Avatar name={t("Ada Lovelace")} size={32} />;
}

export function AvatarExample2() {
  const t = useText();
  return <Avatar name={t("Sasha")} size={44} />;
}

export function AvatarExample3() {
  const t = useText();
  return <Avatar name={t("Ren Ito")} size={56} />;
}

export function BadgeExample1() {
  const t = useText();
  return <Badge tone="success">{t("Complete")}</Badge>;
}

export function BadgeExample2() {
  const t = useText();
  return <Badge tone="accent">{t("In progress")}</Badge>;
}

export function BadgeExample3() {
  const t = useText();
  return <Badge tone="danger">{t("Overdue")}</Badge>;
}

export function AccordionExample1() {
  const t = useText();
  return (
    <Accordion
      items={[
        { value: "a", title: t("Delivery"), content: t("Two business days") },
        { value: "b", title: t("Pickup"), content: t("Weekdays until 6 pm") },
      ]}
    />
  );
}

export function AccordionExample2() {
  const t = useText();
  return (
    <Accordion
      multiple
      items={[
        { value: "a", title: t("Returns"), content: t("Within 30 days") },
        {
          value: "b",
          title: t("Refunds"),
          content: t("Back to the original payment method"),
        },
      ]}
    />
  );
}

export function AccordionExample3() {
  const t = useText();
  return (
    <Accordion
      defaultValue={["a"]}
      items={[
        {
          value: "a",
          title: t("Opening hours"),
          content: t("Daily from 10 am to 8 pm"),
        },
        { value: "b", title: t("Support"), content: t("Weekdays until 6 pm") },
      ]}
    />
  );
}

export function AlertExample1() {
  const t = useText();
  return (
    <Alert tone="neutral" title={t("Note")}>
      {t("Review your list.")}
    </Alert>
  );
}

export function AlertExample2() {
  const t = useText();
  return (
    <Alert tone="success" title={t("Saved")}>
      {t("Your edits are safe.")}
    </Alert>
  );
}

export function AlertExample3() {
  const t = useText();
  return (
    <Alert tone="danger" title={t("Offline")}>
      {t("Retry when connected.")}
    </Alert>
  );
}

export function ProgressExample1() {
  const t = useText();
  return <Progress label={t("Completion")} value={61} />;
}

export function ProgressExample2() {
  const t = useText();
  return <Progress label={t("Completion")} value={0} />;
}

export function ProgressExample3() {
  const t = useText();
  return <Progress label={t("Completion")} value={100} />;
}

export function SpinnerExample1() {
  const t = useText();
  return <Spinner label={t("Syncing")} size={20} />;
}

export function SpinnerExample2() {
  const t = useText();
  return <Spinner label={t("Syncing")} size={16} />;
}

export function SpinnerExample3() {
  const t = useText();
  return <Spinner label={t("Syncing")} size={30} />;
}

export function SkeletonExample1() {
  return (
    <Stack aria-busy>
      {Array.from({ length: 2 }, (_, i) => (
        <Skeleton key={i} width={100 - i * 15 + "%"} />
      ))}
    </Stack>
  );
}

export function SkeletonExample2() {
  return (
    <Stack aria-busy>
      {Array.from({ length: 3 }, (_, i) => (
        <Skeleton key={i} width={100 - i * 15 + "%"} />
      ))}
    </Stack>
  );
}

export function SkeletonExample3() {
  return (
    <Stack aria-busy>
      {Array.from({ length: 4 }, (_, i) => (
        <Skeleton key={i} width={100 - i * 15 + "%"} />
      ))}
    </Stack>
  );
}

export function EmptyStateExample1() {
  const t = useText();
  return (
    <EmptyState title={t("No tasks")} description={t("Your list is clear.")} />
  );
}

export function EmptyStateExample2() {
  const t = useText();
  return (
    <EmptyState
      title={t("No results")}
      description={t("Try another search.")}
    />
  );
}

export function EmptyStateExample3() {
  const t = useText();
  return (
    <EmptyState
      title={t("No invoices")}
      description={t("Record your first sale.")}
    />
  );
}

export function StackExample1() {
  const t = useText();
  return (
    <Stack gap={6}>
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Stack>
  );
}

export function StackExample2() {
  const t = useText();
  return (
    <Stack alignItems="center">
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Stack>
  );
}

export function StackExample3() {
  const t = useText();
  return (
    <Stack alignItems="flex-end">
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Stack>
  );
}

export function FlexExample1() {
  const t = useText();
  return (
    <Flex gap={6}>
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Flex>
  );
}

export function FlexExample2() {
  const t = useText();
  return (
    <Flex justifyContent="space-between">
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Flex>
  );
}

export function FlexExample3() {
  const t = useText();
  return (
    <Flex flexDirection="row-reverse">
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Flex>
  );
}

export function GridExample1() {
  const t = useText();
  return (
    <Grid columns={2}>
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Grid>
  );
}

export function GridExample2() {
  const t = useText();
  return (
    <Grid columns={3}>
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Grid>
  );
}

export function GridExample3() {
  const t = useText();
  return (
    <Grid columns="1fr 2fr">
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Grid>
  );
}

export function ContainerExample1() {
  const t = useText();
  return (
    <Container maxWidth={220}>
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Container>
  );
}

export function ContainerExample2() {
  const t = useText();
  return (
    <Container maxWidth={160}>
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Container>
  );
}

export function ContainerExample3() {
  const t = useText();
  return (
    <Container maxWidth="100%">
      <Badge>{t("One")}</Badge>
      <Badge tone="accent">{t("Two")}</Badge>
    </Container>
  );
}

export function SeparatorExample1() {
  const t = useText();
  return (
    <div>
      {t("Morning")}
      <Separator />
      {t("Evening")}
    </div>
  );
}

export function SeparatorExample2() {
  const t = useText();
  return (
    <div>
      {t("Morning")}
      <Separator style={{ marginBlock: 24 }} />
      {t("Evening")}
    </div>
  );
}

export function SeparatorExample3() {
  const t = useText();
  return (
    <div>
      {t("Morning")}
      <Separator style={{ borderTopStyle: "dashed" }} />
      {t("Evening")}
    </div>
  );
}

export function ScrollAreaExample1() {
  const t = useText();
  return (
    <ScrollArea label={t("Activity 1")} maxHeight={86}>
      <Stack>
        {Array.from({ length: 12 }, (_, i) => (
          <Text key={i}>
            {t("Session")} {i + 1}
          </Text>
        ))}
      </Stack>
    </ScrollArea>
  );
}

export function ScrollAreaExample2() {
  const t = useText();
  return (
    <ScrollArea label={t("Activity 2")} maxHeight={120}>
      <Stack>
        {Array.from({ length: 12 }, (_, i) => (
          <Text key={i}>
            {t("Session")} {i + 1}
          </Text>
        ))}
      </Stack>
    </ScrollArea>
  );
}

export function ScrollAreaExample3() {
  const t = useText();
  return (
    <ScrollArea label={t("Activity 3")} maxHeight={164}>
      <Stack>
        {Array.from({ length: 12 }, (_, i) => (
          <Text key={i}>
            {t("Session")} {i + 1}
          </Text>
        ))}
      </Stack>
    </ScrollArea>
  );
}

export function TextExample1() {
  const t = useText();
  return <Text variant="heading">{t("Today")}</Text>;
}

export function TextExample2() {
  const t = useText();
  return <Text variant="caption">{t("Updated just now")}</Text>;
}

export function TextExample3() {
  const t = useText();
  return <Text variant="number">{t("1,250.00")}</Text>;
}

export function I18nProviderExample1() {
  const [russian, setRussian] = useState(true);
  return (
    <Stack>
      <Switch checked={russian} onCheckedChange={setRussian}>
        Русский
      </Switch>
      <I18nProvider locale={russian ? "ru-RU" : "en-US"}>
        <DatePicker
          label={russian ? "Дата" : "Date"}
          defaultValue="2027-05-04"
        />
      </I18nProvider>
    </Stack>
  );
}

export function I18nProviderExample2() {
  return (
    <I18nProvider locale="ru">
      <Combobox label="Город" items={["Выкса", "Москва", "Самара"]} />
    </I18nProvider>
  );
}

export function I18nProviderExample3() {
  return (
    <I18nProvider locale="ru-RU">
      <Slider label="Вес" step={0.1} max={10} defaultValue={2.5} unit=" кг" />
    </I18nProvider>
  );
}
