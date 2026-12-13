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
  return <Calendar label="Choose a day" />;
}

export function CalendarExample2() {
  return (
    <Calendar
      label="Departure"
      defaultValue="2026-07-14"
      min="2026-07-01"
      max="2026-07-31"
    />
  );
}

export function CalendarExample3() {
  const [day, set] = useState<string | null>(null);
  return (
    <Stack>
      <Calendar label="Plan" value={day} onValueChange={set} />
      <Text>{day ?? "Pick a day"}</Text>
    </Stack>
  );
}

export function DatePickerExample1() {
  return <DatePicker label="Due date" defaultValue="2026-12-18" />;
}

export function DatePickerExample2() {
  return (
    <DatePicker label="First session" name="start" min="2027-01-01" required />
  );
}

export function DatePickerExample3() {
  return <DatePicker label="Issued" disabled defaultValue="2026-08-03" />;
}

export function TimePickerExample1() {
  return <TimePicker label="Wake up" defaultValue="07:30" />;
}

export function TimePickerExample2() {
  return <TimePicker label="Dinner" hourCycle={12} defaultValue="19:00" />;
}

export function TimePickerExample3() {
  const [time, set] = useState<string | null>("14:00");
  return (
    <Stack>
      <TimePicker label="Meet" value={time} onValueChange={set} />
      <Badge>{time ?? "TBD"}</Badge>
    </Stack>
  );
}

export function DateRangePickerExample1() {
  return (
    <DateRangePicker
      label="Stay"
      defaultValue={{ start: "2027-02-05", end: "2027-02-12" }}
    />
  );
}

export function DateRangePickerExample2() {
  return (
    <DateRangePicker label="Holiday" startName="from" endName="to" required />
  );
}

export function DateRangePickerExample3() {
  return (
    <DateRangePicker label="August only" min="2027-08-01" max="2027-08-31" />
  );
}

export function FieldExample1() {
  return (
    <Field label="Email" hint="For reminders">
      <Input type="email" placeholder="you@example.com" />
    </Field>
  );
}

export function FieldExample2() {
  return (
    <Field label="Task" error="Enter a task">
      <Input required />
    </Field>
  );
}

export function FieldExample3() {
  return (
    <Field label="Notes">
      <Textarea rows={2} />
    </Field>
  );
}

export function RadioGroupExample1() {
  return (
    <RadioGroup
      label="Plan"
      items={[
        { value: "m", label: "Monthly" },
        { value: "y", label: "Yearly" },
      ]}
      defaultValue="m"
    />
  );
}

export function RadioGroupExample2() {
  return (
    <RadioGroup
      name="format"
      label="Export"
      items={[
        { value: "csv", label: "CSV" },
        { value: "pdf", label: "PDF", disabled: true },
      ]}
    />
  );
}

export function RadioGroupExample3() {
  return (
    <RadioGroup
      label="Mode"
      items={[{ label: "Personal", value: "me" }]}
      disabled
      defaultValue="me"
    />
  );
}

export function ComboboxExample1() {
  return (
    <Combobox
      label="City"
      items={["Paris", "Porto", "Seoul", "Vienna"]}
      placeholder="Search cities"
    />
  );
}

export function ComboboxExample2() {
  return (
    <Combobox
      label="Tag"
      items={["Design", "Home", "Work"]}
      defaultValue="Home"
    />
  );
}

export function ComboboxExample3() {
  return (
    <Combobox
      name="currency"
      label="Currency"
      required
      items={["EUR", "USD", "GBP"]}
    />
  );
}

export function FileUploadExample1() {
  return <FileUpload label="Add a photo" accept="image/*" />;
}

export function FileUploadExample2() {
  return <FileUpload label="Receipts" accept=".pdf,.jpg" multiple />;
}

export function FileUploadExample3() {
  const [count, set] = useState(0);
  return (
    <FileUpload
      label={count + " files selected"}
      multiple
      onFiles={(files) => set(files.length)}
    />
  );
}

export function ColorPickerExample1() {
  return <ColorPicker label="Accent" />;
}

export function ColorPickerExample2() {
  return <ColorPicker label="Ink" defaultValue="#16445c" disabled />;
}

export function ColorPickerExample3() {
  const [color, set] = useState("#36936d");
  return (
    <Stack>
      <ColorPicker label="Sample" value={color} onValueChange={set} />
      <div style={{ background: color, height: 45, borderRadius: 8 }} />
    </Stack>
  );
}

export function InputExample1() {
  return <Input aria-label="Search" type="search" placeholder="Search" />;
}

export function InputExample2() {
  return <Input aria-label="Amount" type="number" step=".01" min="0" />;
}

export function InputExample3() {
  return <Input aria-label="Identifier" readOnly value="VK-026" />;
}

export function TextareaExample1() {
  return <Textarea aria-label="Notes" rows={3} />;
}

export function TextareaExample2() {
  return <Textarea aria-label="Bio" placeholder="About you" maxLength={100} />;
}

export function TextareaExample3() {
  return <Textarea aria-label="Read only" readOnly value="Saved draft" />;
}

export function CheckboxExample1() {
  return <Checkbox defaultChecked>Review budget</Checkbox>;
}

export function CheckboxExample2() {
  return <Checkbox indeterminate>Some items</Checkbox>;
}

export function CheckboxExample3() {
  return <Checkbox disabled>Archived</Checkbox>;
}

export function SwitchExample1() {
  return <Switch>Daily reminders</Switch>;
}

export function SwitchExample2() {
  return (
    <Switch disabled defaultChecked>
      Locked
    </Switch>
  );
}

export function SwitchExample3() {
  const [active, set] = useState(true);
  return (
    <Switch checked={active} onCheckedChange={set}>
      {active ? "Enabled" : "Disabled"}
    </Switch>
  );
}

export function SliderExample1() {
  return <Slider label="Volume" defaultValue={40} unit="%" />;
}

export function SliderExample2() {
  return (
    <Slider label="Exposure" min={-2} max={2} step={0.25} defaultValue={0} />
  );
}

export function SliderExample3() {
  return (
    <Slider label="Budget" marks={false} min={0} max={500} defaultValue={350} />
  );
}

export function SelectExample1() {
  return (
    <Select
      label="List"
      items={[
        { value: "work", label: "Work" },
        { value: "home", label: "Home" },
      ]}
    />
  );
}

export function SelectExample2() {
  return (
    <Select
      label="Color"
      defaultValue="rust"
      items={[
        { label: "Rust", value: "rust" },
        { label: "Mint", value: "mint", disabled: true },
      ]}
    />
  );
}

export function SelectExample3() {
  return <Select label="Size" disabled placeholder="Unavailable" items={[]} />;
}

export function SegmentedControlExample1() {
  return (
    <SegmentedControl
      label="View"
      items={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
      ]}
    />
  );
}

export function SegmentedControlExample2() {
  return (
    <SegmentedControl
      label="Scale"
      defaultValue="m"
      items={["s", "m", "l"].map((value) => ({
        label: value.toUpperCase(),
        value,
      }))}
    />
  );
}

export function SegmentedControlExample3() {
  return (
    <SegmentedControl
      label="Plan"
      items={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team", disabled: true },
      ]}
    />
  );
}

export function ButtonExample1() {
  return <Button>Save changes</Button>;
}

export function ButtonExample2() {
  return (
    <Button variant="danger" size="sm">
      Remove
    </Button>
  );
}

export function ButtonExample3() {
  const [n, set] = useState(0);
  return <Button onClick={() => set(n + 1)}>Count {n}</Button>;
}

export function IconButtonExample1() {
  return (
    <IconButton aria-label="Create">
      <Plus />
    </IconButton>
  );
}

export function IconButtonExample2() {
  return (
    <IconButton size="lg" variant="primary" aria-label="Save">
      <Check />
    </IconButton>
  );
}

export function IconButtonExample3() {
  return (
    <IconButton aria-label="Close" variant="ghost">
      <X />
    </IconButton>
  );
}

export function ButtonGroupExample1() {
  return (
    <ButtonGroup label="Editing">
      <Button variant="secondary">Cancel</Button>
      <Button>Save</Button>
    </ButtonGroup>
  );
}

export function ButtonGroupExample2() {
  return (
    <ButtonGroup label="Tools">
      <Toggle>Bold</Toggle>
      <Toggle>Italic</Toggle>
    </ButtonGroup>
  );
}

export function ButtonGroupExample3() {
  return (
    <ButtonGroup label="Actions">
      <IconButton aria-label="Add">
        <Plus />
      </IconButton>
      <IconButton aria-label="Remove">
        <X />
      </IconButton>
    </ButtonGroup>
  );
}

export function ToggleExample1() {
  return <Toggle>Pin to top</Toggle>;
}

export function ToggleExample2() {
  return <Toggle defaultPressed>Bold</Toggle>;
}

export function ToggleExample3() {
  const [on, set] = useState(false);
  return (
    <Toggle pressed={on} onPressedChange={set}>
      Focus {on ? "on" : "off"}
    </Toggle>
  );
}

export function TabsExample1() {
  return (
    <Tabs
      label="Tasks"
      defaultValue="Work"
      items={["Work", "Home", "All"].map((value) => ({
        value,
        label: value,
        content: value + " tasks",
      }))}
    />
  );
}

export function TabsExample2() {
  return (
    <Tabs
      label="Tasks"
      defaultValue="Home"
      items={["Work", "Home", "All"].map((value) => ({
        value,
        label: value,
        content: value + " tasks",
      }))}
    />
  );
}

export function TabsExample3() {
  return (
    <Tabs
      label="Tasks"
      defaultValue="All"
      items={["Work", "Home", "All"].map((value) => ({
        value,
        label: value,
        content: value + " tasks",
      }))}
    />
  );
}

export function BreadcrumbsExample1() {
  return (
    <Breadcrumbs
      label="Path 1"
      items={[
        { href: "#Desk", label: "Desk" },
        { href: "#Overview", label: "Overview" },
        { href: "#Examples", label: "Examples" },
      ]}
    />
  );
}

export function BreadcrumbsExample2() {
  return (
    <Breadcrumbs
      label="Path 2"
      items={[
        { href: "#Overview", label: "Overview" },
        { href: "#Examples", label: "Examples" },
      ]}
    />
  );
}

export function BreadcrumbsExample3() {
  return (
    <Breadcrumbs
      label="Path 3"
      items={[{ href: "#Examples", label: "Examples" }]}
    />
  );
}

export function PaginationExample1() {
  const [page, set] = useState(1);
  return (
    <Pagination label="Pages 1" page={page} pages={6} onPageChange={set} />
  );
}

export function PaginationExample2() {
  const [page, set] = useState(3);
  return (
    <Pagination label="Pages 2" page={page} pages={6} onPageChange={set} />
  );
}

export function PaginationExample3() {
  const [page, set] = useState(6);
  return (
    <Pagination label="Pages 3" page={page} pages={6} onPageChange={set} />
  );
}

export function SidebarExample1() {
  return (
    <Sidebar
      label="Side links 1"
      current="#Desk"
      items={[
        { href: "#Desk", label: "Desk" },
        { href: "#Overview", label: "Overview" },
        { href: "#Examples", label: "Examples" },
      ]}
    />
  );
}

export function SidebarExample2() {
  return (
    <Sidebar
      label="Side links 2"
      current="#Overview"
      items={[
        { href: "#Overview", label: "Overview" },
        { href: "#Examples", label: "Examples" },
      ]}
    />
  );
}

export function SidebarExample3() {
  return (
    <Sidebar
      label="Side links 3"
      current="#Examples"
      items={[{ href: "#Examples", label: "Examples" }]}
    />
  );
}

export function NavigationMenuExample1() {
  return (
    <NavigationMenu
      label="Destinations 1"
      current="#Desk"
      items={[
        { href: "#Desk", label: "Desk" },
        { href: "#Overview", label: "Overview" },
        { href: "#Examples", label: "Examples" },
      ]}
    />
  );
}

export function NavigationMenuExample2() {
  return (
    <NavigationMenu
      label="Destinations 2"
      current="#Overview"
      items={[
        { href: "#Overview", label: "Overview" },
        { href: "#Examples", label: "Examples" },
      ]}
    />
  );
}

export function NavigationMenuExample3() {
  return (
    <NavigationMenu
      label="Destinations 3"
      current="#Examples"
      items={[{ href: "#Examples", label: "Examples" }]}
    />
  );
}

export function CommandPaletteExample1() {
  const [open, show] = useState(false);
  const [label, set] = useState("Commands");
  return (
    <>
      <Button
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          show(true);
        }}
      >
        {label}
      </Button>
      <CommandPalette
        open={open}
        onOpenChange={show}
        commands={["New task", "Settings", "Search"].map((label) => ({
          label,
          run: () => set(label),
        }))}
      />
    </>
  );
}

export function CommandPaletteExample2() {
  const [open, show] = useState(false);
  const [label, set] = useState("Commands");
  return (
    <>
      <Button
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          show(true);
        }}
      >
        {label}
      </Button>
      <CommandPalette
        open={open}
        onOpenChange={show}
        commands={["Open calendar", "Settings", "Search"].map((label) => ({
          label,
          run: () => set(label),
        }))}
      />
    </>
  );
}

export function CommandPaletteExample3() {
  const [open, show] = useState(false);
  const [label, set] = useState("Commands");
  return (
    <>
      <Button
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          show(true);
        }}
      >
        {label}
      </Button>
      <CommandPalette
        open={open}
        onOpenChange={show}
        commands={["Archive list", "Settings", "Search"].map((label) => ({
          label,
          run: () => set(label),
        }))}
      />
    </>
  );
}

export function DialogExample1() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>Settings</Button>} />
      <Dialog.Content>
        <Stack>
          <Dialog.Title>Settings</Dialog.Title>
          <Checkbox>Sync calendar</Checkbox>
          <Dialog.Close render={<Button>Done</Button>} />
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export function DialogExample2() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>Notifications</Button>} />
      <Dialog.Content>
        <Stack>
          <Dialog.Title>Notifications</Dialog.Title>
          <Switch>Daily alerts</Switch>
          <Dialog.Close render={<Button>Done</Button>} />
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export function DialogExample3() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>About</Button>} />
      <Dialog.Content>
        <Stack>
          <Dialog.Title>About</Dialog.Title>
          <Dialog.Description>Built with Vyksa UI.</Dialog.Description>
          <Dialog.Close render={<Button>Done</Button>} />
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export function DrawerExample1() {
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button>Settings</Button>} />
      <Drawer.Content side="right">
        <Stack>
          <Drawer.Title>Settings</Drawer.Title>
          <Checkbox>Sync calendar</Checkbox>
          <Drawer.Close render={<Button>Done</Button>} />
        </Stack>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export function DrawerExample2() {
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button>Notifications</Button>} />
      <Drawer.Content side="left">
        <Stack>
          <Drawer.Title>Notifications</Drawer.Title>
          <Switch>Daily alerts</Switch>
          <Drawer.Close render={<Button>Done</Button>} />
        </Stack>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export function DrawerExample3() {
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button>About</Button>} />
      <Drawer.Content side="bottom">
        <Stack>
          <Drawer.Title>About</Drawer.Title>
          <Drawer.Description>Built with Vyksa UI.</Drawer.Description>
          <Drawer.Close render={<Button>Done</Button>} />
        </Stack>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export function PopoverExample1() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button>Settings</Button>} />
      <Popover.Content side="bottom">
        <Stack>
          <Popover.Title>Settings</Popover.Title>
          <Checkbox>Sync calendar</Checkbox>
          <Popover.Close render={<Button>Done</Button>} />
        </Stack>
      </Popover.Content>
    </Popover.Root>
  );
}

export function PopoverExample2() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button>Notifications</Button>} />
      <Popover.Content side="top">
        <Stack>
          <Popover.Title>Notifications</Popover.Title>
          <Switch>Daily alerts</Switch>
          <Popover.Close render={<Button>Done</Button>} />
        </Stack>
      </Popover.Content>
    </Popover.Root>
  );
}

export function PopoverExample3() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button>About</Button>} />
      <Popover.Content side="right">
        <Stack>
          <Popover.Title>About</Popover.Title>
          <Popover.Description>Built with Vyksa UI.</Popover.Description>
          <Popover.Close render={<Button>Done</Button>} />
        </Stack>
      </Popover.Content>
    </Popover.Root>
  );
}

export function DropdownMenuExample1() {
  const [last, set] = useState("Choose an action");
  return (
    <Stack>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<Button>Options</Button>} />
        <DropdownMenu.Content>
          <DropdownMenu.Item onClick={() => set("Copied")}>
            Copy
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item onClick={() => set("Open")}>
            Open
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <Text variant="caption">{last}</Text>
    </Stack>
  );
}

export function DropdownMenuExample2() {
  const [last, set] = useState("Choose an action");
  return (
    <Stack>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<Button>Options</Button>} />
        <DropdownMenu.Content>
          <DropdownMenu.Item onClick={() => set("Copied")}>
            Copy
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item disabled onClick={() => set("Archive")}>
            Archive
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <Text variant="caption">{last}</Text>
    </Stack>
  );
}

export function DropdownMenuExample3() {
  const [last, set] = useState("Choose an action");
  return (
    <Stack>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<Button>Options</Button>} />
        <DropdownMenu.Content>
          <DropdownMenu.Item onClick={() => set("Copied")}>
            Copy
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item tone="danger" onClick={() => set("Delete")}>
            Delete
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <Text variant="caption">{last}</Text>
    </Stack>
  );
}

export function ContextMenuExample1() {
  const [last, set] = useState("Choose an action");
  return (
    <Stack>
      <ContextMenu.Root>
        <ContextMenu.Trigger
          tabIndex={0}
          style={{ padding: 14, border: "1px dashed", borderRadius: 8 }}
        >
          Right-click or press Shift + F10
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item onClick={() => set("Copied")}>
            Copy
          </ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.Item onClick={() => set("Open")}>Open</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <Text variant="caption">{last}</Text>
    </Stack>
  );
}

export function ContextMenuExample2() {
  const [last, set] = useState("Choose an action");
  return (
    <Stack>
      <ContextMenu.Root>
        <ContextMenu.Trigger
          tabIndex={0}
          style={{ padding: 14, border: "1px dashed", borderRadius: 8 }}
        >
          Right-click or press Shift + F10
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item onClick={() => set("Copied")}>
            Copy
          </ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.Item disabled onClick={() => set("Archive")}>
            Archive
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <Text variant="caption">{last}</Text>
    </Stack>
  );
}

export function ContextMenuExample3() {
  const [last, set] = useState("Choose an action");
  return (
    <Stack>
      <ContextMenu.Root>
        <ContextMenu.Trigger
          tabIndex={0}
          style={{ padding: 14, border: "1px dashed", borderRadius: 8 }}
        >
          Right-click or press Shift + F10
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item onClick={() => set("Copied")}>
            Copy
          </ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.Item tone="danger" onClick={() => set("Delete")}>
            Delete
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <Text variant="caption">{last}</Text>
    </Stack>
  );
}

export function TooltipExample1() {
  return (
    <Tooltip content="Create task" side="top">
      <IconButton aria-label="Create task">
        <Plus />
      </IconButton>
    </Tooltip>
  );
}

export function TooltipExample2() {
  return (
    <Tooltip content="Create task" side="bottom">
      <IconButton aria-label="Create task">
        <Plus />
      </IconButton>
    </Tooltip>
  );
}

export function TooltipExample3() {
  return (
    <Tooltip content="Create task" side="right">
      <IconButton aria-label="Create task">
        <Plus />
      </IconButton>
    </Tooltip>
  );
}

export function ToastExample1() {
  function Trigger() {
    const { add } = Toast.useManager();
    return <Button onClick={() => add({ title: "Saved" })}>Show toast</Button>;
  }
  return (
    <Toast.Provider label="Notifications 1">
      <Trigger />
    </Toast.Provider>
  );
}

export function ToastExample2() {
  function Trigger() {
    const { add } = Toast.useManager();
    return (
      <Button
        onClick={() =>
          add({ title: "Imported", description: "12 new entries" })
        }
      >
        Show toast
      </Button>
    );
  }
  return (
    <Toast.Provider label="Notifications 2">
      <Trigger />
    </Toast.Provider>
  );
}

export function ToastExample3() {
  function Trigger() {
    const { add } = Toast.useManager();
    return (
      <Button onClick={() => add({ title: "Pinned", timeout: 0 })}>
        Show toast
      </Button>
    );
  }
  return (
    <Toast.Provider label="Notifications 3">
      <Trigger />
    </Toast.Provider>
  );
}

export function TableExample1() {
  return (
    <Table aria-label="Books">
      <thead>
        <tr>
          <th>Books</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>This week</td>
          <td>12</td>
        </tr>
        <tr>
          <td>Last week</td>
          <td>9</td>
        </tr>
      </tbody>
    </Table>
  );
}

export function TableExample2() {
  return (
    <Table aria-label="Expenses">
      <thead>
        <tr>
          <th>Expenses</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>This week</td>
          <td>13</td>
        </tr>
        <tr>
          <td>Last week</td>
          <td>10</td>
        </tr>
      </tbody>
    </Table>
  );
}

export function TableExample3() {
  return (
    <Table aria-label="Projects">
      <thead>
        <tr>
          <th>Projects</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>This week</td>
          <td>14</td>
        </tr>
        <tr>
          <td>Last week</td>
          <td>11</td>
        </tr>
      </tbody>
    </Table>
  );
}

export function DataTableExample1() {
  return (
    <DataTable
      label="Materials"
      pageSize={2}
      rows={[
        { name: "Paper", qty: 8 },
        { name: "Ink", qty: 14 },
        { name: "Tape", qty: 6 },
        { name: "Pens", qty: 21 },
      ]}
      rowKey={(r) => r.name}
      columns={[
        { label: "Item", value: (r) => r.name },
        { label: "Stock", value: (r) => r.qty },
      ]}
    />
  );
}

export function DataTableExample2() {
  return (
    <DataTable
      label="Inventory"
      pageSize={3}
      rows={[
        { name: "Paper", qty: 8 },
        { name: "Ink", qty: 14 },
        { name: "Tape", qty: 6 },
        { name: "Pens", qty: 21 },
      ]}
      rowKey={(r) => r.name}
      columns={[
        { label: "Item", value: (r) => r.name },
        { label: "Stock", value: (r) => r.qty },
      ]}
    />
  );
}

export function DataTableExample3() {
  return (
    <DataTable
      label="Stock"
      pageSize={5}
      rows={[
        { name: "Paper", qty: 8 },
        { name: "Ink", qty: 14 },
        { name: "Tape", qty: 6 },
        { name: "Pens", qty: 21 },
      ]}
      rowKey={(r) => r.name}
      columns={[
        { label: "Item", value: (r) => r.name },
        { label: "Stock", value: (r) => r.qty },
      ]}
    />
  );
}

export function CardExample1() {
  return <Card>Saved to drafts</Card>;
}

export function CardExample2() {
  return (
    <Card>
      <Stack>
        <Text variant="caption">Remaining</Text>
        <Text variant="number">$842</Text>
      </Stack>
    </Card>
  );
}

export function CardExample3() {
  return (
    <Card>
      <Switch>Show previews</Switch>
    </Card>
  );
}

export function AvatarExample1() {
  return <Avatar name="Ada Lovelace" size={32} />;
}

export function AvatarExample2() {
  return <Avatar name="Sasha" size={44} />;
}

export function AvatarExample3() {
  return <Avatar name="Ren Ito" size={56} />;
}

export function BadgeExample1() {
  return <Badge tone="success">Complete</Badge>;
}

export function BadgeExample2() {
  return <Badge tone="accent">In progress</Badge>;
}

export function BadgeExample3() {
  return <Badge tone="danger">Overdue</Badge>;
}

export function AccordionExample1() {
  return (
    <Accordion
      items={[
        { value: "a", title: "Delivery", content: "Two business days" },
        { value: "b", title: "Pickup", content: "Weekdays until 6 pm" },
      ]}
    />
  );
}

export function AccordionExample2() {
  return (
    <Accordion
      multiple
      items={[
        { value: "a", title: "Returns", content: "Within 30 days" },
        {
          value: "b",
          title: "Refunds",
          content: "Back to the original payment method",
        },
      ]}
    />
  );
}

export function AccordionExample3() {
  return (
    <Accordion
      defaultValue={["a"]}
      items={[
        {
          value: "a",
          title: "Opening hours",
          content: "Daily from 10 am to 8 pm",
        },
        { value: "b", title: "Support", content: "Weekdays until 6 pm" },
      ]}
    />
  );
}

export function AlertExample1() {
  return (
    <Alert tone="neutral" title="Note">
      Review your list.
    </Alert>
  );
}

export function AlertExample2() {
  return (
    <Alert tone="success" title="Saved">
      Your edits are safe.
    </Alert>
  );
}

export function AlertExample3() {
  return (
    <Alert tone="danger" title="Offline">
      Retry when connected.
    </Alert>
  );
}

export function ProgressExample1() {
  return <Progress label="Completion" value={61} />;
}

export function ProgressExample2() {
  return <Progress label="Completion" value={0} />;
}

export function ProgressExample3() {
  return <Progress label="Completion" value={100} />;
}

export function SpinnerExample1() {
  return <Spinner label="Syncing" size={20} />;
}

export function SpinnerExample2() {
  return <Spinner label="Syncing" size={16} />;
}

export function SpinnerExample3() {
  return <Spinner label="Syncing" size={30} />;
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
  return <EmptyState title="No tasks" description="Your list is clear." />;
}

export function EmptyStateExample2() {
  return <EmptyState title="No results" description="Try another search." />;
}

export function EmptyStateExample3() {
  return (
    <EmptyState title="No invoices" description="Record your first sale." />
  );
}

export function StackExample1() {
  return (
    <Stack gap={6}>
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Stack>
  );
}

export function StackExample2() {
  return (
    <Stack alignItems="center">
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Stack>
  );
}

export function StackExample3() {
  return (
    <Stack alignItems="flex-end">
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Stack>
  );
}

export function FlexExample1() {
  return (
    <Flex gap={6}>
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Flex>
  );
}

export function FlexExample2() {
  return (
    <Flex justifyContent="space-between">
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Flex>
  );
}

export function FlexExample3() {
  return (
    <Flex flexDirection="row-reverse">
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Flex>
  );
}

export function GridExample1() {
  return (
    <Grid columns={2}>
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Grid>
  );
}

export function GridExample2() {
  return (
    <Grid columns={3}>
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Grid>
  );
}

export function GridExample3() {
  return (
    <Grid columns="1fr 2fr">
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Grid>
  );
}

export function ContainerExample1() {
  return (
    <Container maxWidth={220}>
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Container>
  );
}

export function ContainerExample2() {
  return (
    <Container maxWidth={160}>
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Container>
  );
}

export function ContainerExample3() {
  return (
    <Container maxWidth="100%">
      <Badge>One</Badge>
      <Badge tone="accent">Two</Badge>
    </Container>
  );
}

export function SeparatorExample1() {
  return (
    <div>
      Morning
      <Separator />
      Evening
    </div>
  );
}

export function SeparatorExample2() {
  return (
    <div>
      Morning
      <Separator style={{ marginBlock: 24 }} />
      Evening
    </div>
  );
}

export function SeparatorExample3() {
  return (
    <div>
      Morning
      <Separator style={{ borderTopStyle: "dashed" }} />
      Evening
    </div>
  );
}

export function ScrollAreaExample1() {
  return (
    <ScrollArea label="Activity 1" maxHeight={86}>
      <Stack>
        {Array.from({ length: 12 }, (_, i) => (
          <Text key={i}>Session {i + 1}</Text>
        ))}
      </Stack>
    </ScrollArea>
  );
}

export function ScrollAreaExample2() {
  return (
    <ScrollArea label="Activity 2" maxHeight={120}>
      <Stack>
        {Array.from({ length: 12 }, (_, i) => (
          <Text key={i}>Session {i + 1}</Text>
        ))}
      </Stack>
    </ScrollArea>
  );
}

export function ScrollAreaExample3() {
  return (
    <ScrollArea label="Activity 3" maxHeight={164}>
      <Stack>
        {Array.from({ length: 12 }, (_, i) => (
          <Text key={i}>Session {i + 1}</Text>
        ))}
      </Stack>
    </ScrollArea>
  );
}

export function TextExample1() {
  return <Text variant="heading">Today</Text>;
}

export function TextExample2() {
  return <Text variant="caption">Updated just now</Text>;
}

export function TextExample3() {
  return <Text variant="number">1,250.00</Text>;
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
