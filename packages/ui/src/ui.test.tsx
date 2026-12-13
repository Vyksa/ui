import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Checkbox,
  Switch,
  Button,
  IconButton,
  Tooltip,
  Input,
  Textarea,
  Card,
  Separator,
} from "./index";
afterEach(cleanup);
it("supports keyboard toggles and clickable labels", async () => {
  const user = userEvent.setup();
  render(
    <>
      <Checkbox>Budget</Checkbox>
      <Switch>Reminder</Switch>
    </>,
  );
  for (const [role, name] of [
    ["checkbox", "Budget"],
    ["switch", "Reminder"],
  ]) {
    const control = screen.getByRole(role, { name });
    await user.tab();
    expect(document.activeElement).toBe(control);
    await user.keyboard(" ");
    expect(control.getAttribute("aria-checked")).toBe("true");
    await user.click(screen.getByText(name));
    expect(control.getAttribute("aria-checked")).toBe("false");
  }
});
it("passes form values through and avoids accidental submission", async () => {
  const user = userEvent.setup();
  const submit = vi.fn((e) => e.preventDefault());
  render(
    <form onSubmit={submit}>
      <Card>
        <Input name="title" aria-label="Title" />
        <Separator />
        <Textarea name="notes" aria-label="Notes" />
        <Button>Preview</Button>
      </Card>
    </form>,
  );
  await user.type(screen.getByLabelText("Title"), "Plan");
  await user.type(screen.getByLabelText("Notes"), "June");
  await user.click(screen.getByText("Preview"));
  expect(submit).not.toHaveBeenCalled();
  expect(
    Object.fromEntries(new FormData(document.querySelector("form")!)),
  ).toEqual({ title: "Plan", notes: "June" });
  expect(screen.getByRole("separator")).toBeTruthy();
});
it("opens a tooltip on keyboard focus and dismisses on Escape", async () => {
  const user = userEvent.setup();
  render(
    <Tooltip content="Edit task">
      <IconButton aria-label="Edit">+</IconButton>
    </Tooltip>,
  );
  const description = screen
    .getByRole("button")
    .getAttribute("aria-describedby")!;
  expect(document.getElementById(description)?.textContent).toBe("Edit task");
  await user.tab();
  expect((await screen.findByRole("tooltip")).textContent).toContain(
    "Edit task",
  );
  expect(screen.getByRole("button").getAttribute("aria-describedby")).toBe(
    screen.getByRole("tooltip").id,
  );
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("tooltip")).toBeNull();
});

it("keeps the mixed checkbox state accessible and ignores disabled switches", async () => {
  const change = vi.fn();
  const user = userEvent.setup();
  render(
    <>
      <Checkbox indeterminate>All tasks</Checkbox>
      <Switch disabled onCheckedChange={change}>
        Sync
      </Switch>
    </>,
  );
  expect(
    screen
      .getByRole("checkbox", { name: "All tasks" })
      .getAttribute("aria-checked"),
  ).toBe("mixed");
  await user.click(screen.getByText("Sync"));
  expect(change).not.toHaveBeenCalled();
});
