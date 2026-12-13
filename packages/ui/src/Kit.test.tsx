import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Field,
  Pagination,
  ContextMenu,
  Input,
  Toggle,
  RadioGroup,
  FileUpload,
  Combobox,
  DataTable,
  Table,
  CommandPalette,
  Progress,
  Tabs,
  Calendar,
  DatePicker,
  TimePicker,
  DateRangePicker,
  Accordion,
  Avatar,
  Drawer,
  Button,
} from "./index";
afterEach(cleanup);
it("links hints and validation errors without dropping external descriptions", () => {
  render(
    <Field label="Name" error="Missing">
      <Input aria-describedby="hint" />
    </Field>,
  );
  const input = screen.getByLabelText("Name");
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.getAttribute("aria-describedby")).toBe(
    "hint " + screen.getByText("Missing").id,
  );
});
it("supports a controlled toggle and a form radio choice", async () => {
  const user = userEvent.setup(),
    change = vi.fn();
  render(
    <form>
      <Toggle pressed={false} onPressedChange={change}>
        Bold
      </Toggle>
      <RadioGroup
        label="Currency"
        name="unit"
        items={[
          { value: "eu", label: "Euro" },
          { value: "jp", label: "Yen" },
        ]}
      />
    </form>,
  );
  await user.click(screen.getByText("Bold"));
  expect(change).toHaveBeenCalledWith(true);
  expect(screen.getByText("Bold").getAttribute("aria-pressed")).toBe("false");
  await user.click(screen.getByText("Yen"));
  expect(new FormData(document.querySelector("form")!).get("unit")).toBe("jp");
});
it("returns files to the caller", async () => {
  const file = new File(["data"], "note.txt", { type: "text/plain" });
  const receive = vi.fn();
  render(<FileUpload label="File" onFiles={receive} />);
  await userEvent.setup().upload(screen.getByLabelText("File"), file);
  expect(receive).toHaveBeenCalledWith([file]);
});
it("selects filtered text from a combobox", async () => {
  const user = userEvent.setup(),
    choose = vi.fn();
  render(
    <Combobox label="City" items={["Oslo", "Paris"]} onValueChange={choose} />,
  );
  await user.type(screen.getByRole("combobox"), "Par");
  await user.click(await screen.findByRole("option", { name: "Paris" }));
  expect(choose.mock.calls.at(-1)?.[0]).toBe("Paris");
});
it("keeps the page accessible while navigating suggestions and closes on Tab", async () => {
  const user = userEvent.setup();
  render(
    <main>
      <h1>Trip</h1>
      <Combobox label="City" items={["Porto", "Paris"]} />
      <button>Continue</button>
    </main>,
  );
  const input = screen.getByRole("combobox");
  const next = screen.getByRole("button", { name: "Continue" });
  await user.type(input, "Po");
  const list = await screen.findByRole("listbox", { name: "City" });
  expect(input.getAttribute("aria-controls")).toBe(list.id);
  expect(screen.getByRole("heading", { name: "Trip" })).toBeTruthy();
  expect(next.closest("[aria-hidden=true], [inert]")).toBeNull();
  await user.keyboard("{ArrowDown}");
  expect(document.activeElement).toBe(input);
  expect(input.getAttribute("aria-activedescendant")).toBe(
    screen.getByRole("option", { name: "Porto" }).id,
  );
  await user.tab();
  expect(document.activeElement).toBe(next);
  await waitFor(() => expect(list.isConnected).toBe(false));
  expect(input.getAttribute("aria-expanded")).toBe("false");
});
it("dismisses suggestions without selecting and supports reopening with the keyboard", async () => {
  const user = userEvent.setup(),
    choose = vi.fn();
  render(
    <Combobox label="City" items={["Porto", "Paris"]} onValueChange={choose} />,
  );
  const input = screen.getByRole("combobox");
  await user.type(input, "Po{ArrowDown}{Escape}");
  expect(choose).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(input);
  expect(input.getAttribute("aria-expanded")).toBe("false");
  await user.clear(input);
  await user.type(input, "Par{ArrowDown}{Enter}");
  expect(choose.mock.calls.at(-1)?.[0]).toBe("Paris");
  expect(document.activeElement).toBe(input);
});
it("sorts numbers and resets pagination after filtering", async () => {
  const user = userEvent.setup();
  const rows = [10, 4, 50, 21];
  render(
    <DataTable
      label="Counts"
      rows={rows}
      columns={[{ label: "Count", value: (r) => r }]}
      rowKey={(r) => r}
      pageSize={2}
    />,
  );
  await user.click(screen.getByText("Count"));
  expect(screen.getAllByRole("cell")[0].textContent).toBe("4");
  await user.click(screen.getByLabelText("Next page"));
  await user.type(screen.getByLabelText("Filter Counts"), "10");
  expect(screen.getByRole("cell").textContent).toBe("10");
  expect(rows).toEqual([10, 4, 50, 21]);
});
it("runs the active command by keyboard", async () => {
  const run = vi.fn(),
    close = vi.fn(),
    user = userEvent.setup();
  render(
    <CommandPalette
      open
      onOpenChange={close}
      commands={[
        { label: "Other", run: () => {} },
        { label: "Save", run },
      ]}
    />,
  );
  await user.type(screen.getByRole("combobox"), "sav{Enter}");
  expect(run).toHaveBeenCalledOnce();
  expect(close).toHaveBeenCalledWith(false);
});
it("clamps progress and displays initials", () => {
  render(
    <>
      <Progress label="Done" value={112} />
      <Avatar name="Ava Jones" />
    </>,
  );
  expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe(
    "100",
  );
  expect(screen.getByRole("img").textContent).toBe("AJ");
});
it("navigates panels and expands sections", async () => {
  const user = userEvent.setup();
  render(
    <Tabs
      label="Test"
      items={[
        { label: "One", value: "1", content: "First" },
        {
          label: "Two",
          value: "2",
          content: (
            <Accordion
              items={[{ value: "a", title: "Expand", content: "More" }]}
            />
          ),
        },
      ]}
    />,
  );
  await user.click(screen.getByText("Two"));
  await user.click(screen.getByText("Expand"));
  expect(screen.getByText("More")).toBeTruthy();
});
it("opens and closes a drawer", async () => {
  const user = userEvent.setup();
  render(
    <Drawer.Root>
      <Drawer.Trigger render={<Button>Open</Button>} />
      <Drawer.Content>
        <Drawer.Title>Preferences</Drawer.Title>
        <Drawer.Close>Close</Drawer.Close>
      </Drawer.Content>
    </Drawer.Root>,
  );
  await user.click(screen.getByText("Open"));
  expect(screen.getByRole("dialog", { name: "Preferences" })).toBeTruthy();
  await user.keyboard("{Escape}");
  expect(screen.getByText("Open").getAttribute("aria-expanded")).toBe("false");
});
it("submits civil dates and a time without a timezone conversion", () => {
  render(
    <form>
      <DatePicker label="Due" name="due" defaultValue="2028-02-29" />
      <DateRangePicker
        label="Stay"
        startName="start"
        endName="end"
        defaultValue={{ start: "2027-01-02", end: "2027-01-04" }}
      />
      <TimePicker label="Time" name="time" defaultValue="17:30" />
    </form>,
  );
  const form = new FormData(document.querySelector("form")!);
  expect(form.get("due")).toBe("2028-02-29");
  expect(form.get("time")).toMatch(/^17:30/);
  expect(form.get("start")).toBe("2027-01-02");
  expect(form.get("end")).toBe("2027-01-04");
});
it("moves to the next month from leap day", async () => {
  render(<Calendar label="Events" defaultValue="2028-02-29" />);
  await userEvent.setup().click(screen.getByLabelText("Next month"));
  expect(screen.getByRole("heading").textContent).toMatch(/March 2028/);
});

it("keeps pagination focused while preventing actions beyond either boundary", async () => {
  const change = vi.fn(),
    user = userEvent.setup();
  const page = (n: number) => (
    <Pagination pages={2} page={n} onPageChange={change} />
  );
  const { rerender } = render(page(1));
  const prev = screen.getByLabelText("Previous page"),
    next = screen.getByLabelText("Next page");
  await user.click(prev);
  expect(change).not.toHaveBeenCalled();
  await user.click(next);
  expect(change).toHaveBeenCalledWith(2);
  rerender(page(2));
  expect(document.activeElement).toBe(next);
  expect(next.getAttribute("aria-disabled")).toBe("true");
  await user.keyboard("{Enter} ");
  expect(change).toHaveBeenCalledTimes(1);
});
it("supports a keyboard context menu on an otherwise noninteractive target", async () => {
  const user = userEvent.setup();
  render(
    <ContextMenu.Root>
      <ContextMenu.Trigger>Project</ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>Archive</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>,
  );
  await user.tab();
  const trigger = screen.getByText("Project");
  expect(document.activeElement).toBe(trigger);
  await user.keyboard("{Shift>}{F10}{/Shift}");
  expect(await screen.findByRole("menuitem", { name: "Archive" })).toBeTruthy();
  await user.keyboard("{Escape}");
  await waitFor(() => expect(document.activeElement).toBe(trigger));
});
it("matches accordion headings to the enclosing page", () => {
  const items = [{ value: "a", title: "Details", content: "Example" }];
  const { rerender } = render(<Accordion items={items} />);
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Details");
  rerender(<Accordion items={items} headingLevel={4} />);
  expect(screen.getByRole("heading", { level: 4 }).textContent).toBe("Details");
});

it("only exposes matching suggestions and restores them after an empty search", async () => {
  const user = userEvent.setup();
  render(<Combobox label="City" items={["Porto", "Paris"]} />);
  const input = screen.getByRole("combobox");
  await user.type(input, "zzz");
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(screen.getByRole("status").textContent).toBe("No results");
  await user.clear(input);
  await user.type(input, "Po");
  expect(input.getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByRole("option").textContent).toBe("Porto");
});

it("adds a named keyboard stop only while a table overflows", async () => {
  let measure = () => {};
  const disconnect = vi.fn();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: () => void) {
        measure = callback;
      }
      observe() {}
      disconnect = disconnect;
    },
  );
  try {
    const { unmount } = render(
      <Table aria-label="Balances">
        <tbody>
          <tr>
            <td>12</td>
          </tr>
        </tbody>
      </Table>,
    );
    const box = screen.getByRole("table").parentElement!;
    expect(box.hasAttribute("tabindex")).toBe(false);
    Object.defineProperty(box, "scrollWidth", { value: 500 });
    Object.defineProperty(box, "clientWidth", {
      value: 320,
      configurable: true,
    });
    act(() => measure());
    await waitFor(() =>
      expect(screen.getByRole("group", { name: "Balances" }).tabIndex).toBe(0),
    );
    Object.defineProperty(box, "clientWidth", { value: 500 });
    act(() => measure());
    await waitFor(() => expect(box.hasAttribute("tabindex")).toBe(false));
    unmount();
    expect(disconnect).toHaveBeenCalledOnce();
  } finally {
    vi.unstubAllGlobals();
  }
});
