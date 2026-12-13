import { afterEach, it, expect } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Slider, Select, SegmentedControl } from "./index";
afterEach(cleanup);
const items = [
  { label: "Day", value: "d" },
  { label: "Week", value: "w", disabled: true },
  { label: "Month", value: "m" },
];
const data = () => new FormData(document.querySelector("form")!).get("choice");
it("steps the slider and submits its raw value", async () => {
  const user = userEvent.setup();
  render(
    <form>
      <Slider
        name="choice"
        label="Duration"
        defaultValue={20}
        step={5}
        unit=" min"
      />
    </form>,
  );
  const input = screen.getByRole("slider", { name: "Duration" });
  await user.tab();
  expect(document.activeElement).toBe(input);
  await user.keyboard("{ArrowRight}");
  expect(data()).toBe("25");
  expect(screen.getByText("25 min")).toBeTruthy();
  await user.keyboard("{End}");
  expect(data()).toBe("100");
});
it("moves the segment selection with the keyboard, skipping disabled items", async () => {
  const user = userEvent.setup();
  render(
    <form>
      <SegmentedControl label="Period" name="choice" items={items} />
    </form>,
  );
  await user.tab();
  await user.keyboard("{ArrowRight}");
  expect(
    screen.getByRole("radio", { name: "Month" }).getAttribute("aria-checked"),
  ).toBe("true");
  expect(data()).toBe("m");
  await user.click(screen.getByText("Day"));
  expect(data()).toBe("d");
});
it("selects by keyboard, submits and dismisses without changing selection", async () => {
  const user = userEvent.setup();
  render(
    <form>
      <Select label="Period" name="choice" items={items} defaultValue="d" />
    </form>,
  );
  const trigger = screen.getByRole("combobox", { name: "Period" });
  await user.tab();
  await user.keyboard("{Enter}");
  await screen.findByRole("listbox");
  await user.keyboard("{End}{Enter}");
  expect(data()).toBe("m");
  await user.click(trigger);
  await user.keyboard("{Escape}");
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(data()).toBe("m");
});

it("aligns the engraved scale to fractional steps without going past the maximum", () => {
  const { container } = render(
    <Slider
      label="Distance"
      min={1}
      max={2.1}
      step={0.25}
      defaultValue={1.5}
    />,
  );
  const marks = container.querySelectorAll("i");
  expect(marks).toHaveLength(5);
  expect(parseFloat(marks[4].style.insetInlineStart)).toBeCloseTo(90.91);
});
it("keeps controlled values until the consumer accepts an update", async () => {
  const user = userEvent.setup();
  const changes: string[] = [];
  render(
    <SegmentedControl
      items={items}
      label="Period"
      value="d"
      onValueChange={(v) => changes.push(v)}
    />,
  );
  await user.click(screen.getByText("Week"));
  await user.click(screen.getByText("Month"));
  expect(changes).toEqual(["m"]);
  expect(
    screen.getByRole("radio", { name: "Day" }).getAttribute("aria-checked"),
  ).toBe("true");
});

it("does not open a listbox with no options and re-enables after loading", async () => {
  const user = userEvent.setup();
  const { rerender } = render(<Select label="Choices" items={[]} />);
  const trigger = screen.getByRole("combobox");
  expect(
    trigger.hasAttribute("disabled") ||
      trigger.getAttribute("aria-disabled") === "true",
  ).toBe(true);
  await user.click(trigger);
  expect(screen.queryByRole("listbox")).toBeNull();
  rerender(<Select label="Choices" items={items} />);
  await user.click(trigger);
  expect(await screen.findByRole("listbox", { name: "Choices" })).toBeTruthy();
});
