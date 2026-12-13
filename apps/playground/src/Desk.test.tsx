import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FlipClock } from "./FlipClock";
import { Desk } from "./Desk";
afterEach(() => {
  cleanup();
  localStorage.clear();
});
it("stores added tasks, completion and removal across visits", async () => {
  const user = userEvent.setup();
  const view = render(<Desk />);
  await user.type(screen.getByLabelText("New task"), "Pack lunch");
  await user.click(screen.getByRole("button", { name: "Add task" }));
  await user.click(screen.getByRole("checkbox", { name: "Pack lunch" }));
  view.unmount();
  render(<Desk />);
  expect(
    screen
      .getByRole("checkbox", { name: "Pack lunch" })
      .getAttribute("aria-checked"),
  ).toBe("true");
  await user.click(screen.getByLabelText("Remove Pack lunch"));
  cleanup();
  render(<Desk />);
  expect(screen.queryByText("Pack lunch")).toBeNull();
});
it("keeps the dial within its range and locks it while running", async () => {
  const user = userEvent.setup();
  render(<Desk />);
  screen.getByRole("slider").focus();
  await user.keyboard("{End}{ArrowRight}");
  expect(screen.getByText("60:00")).toBeTruthy();
  await user.keyboard("{Home}{ArrowLeft}");
  expect(screen.getByText("01:00")).toBeTruthy();
  await user.click(screen.getByText("Start"));
  expect(screen.getByRole("slider").getAttribute("aria-disabled")).toBe("true");
  await user.click(screen.getByText("Pause"));
  await user.click(screen.getByLabelText("Reset timer"));
  expect(screen.getByText("01:00")).toBeTruthy();
});

it("flips only changing plates and skips animation when the dial is set", () => {
  const view = render(<FlipClock seconds={1500} />);
  const moving = () =>
    Array.from(view.container.querySelectorAll(".falling"), (node) =>
      node.getAttribute("data-number"),
    );
  expect(moving()).toEqual([]);
  view.rerender(<FlipClock seconds={1499} />);
  expect(screen.getByText("24:59")).toBeTruthy();
  expect(moving()).toEqual(["5", "0", "0"]);
  view.rerender(<FlipClock seconds={1498} />);
  expect(moving()).toEqual(["9"]);
  view.rerender(<FlipClock seconds={60} />);
  expect(moving()).toEqual([]);
  view.rerender(<FlipClock seconds={59} />);
  expect(screen.getByText("00:59")).toBeTruthy();
  expect(moving()).toEqual(["1", "0", "0"]);
});

it("restores a removed task and its completion state with Undo", async () => {
  const user = userEvent.setup();
  render(<Desk />);
  await user.click(screen.getByLabelText("Remove Review the budget"));
  expect(
    screen.queryByRole("checkbox", { name: "Review the budget" }),
  ).toBeNull();
  await user.click(screen.getByRole("button", { name: "Undo" }));
  expect(screen.getAllByRole("checkbox")[0].getAttribute("aria-checked")).toBe(
    "true",
  );
  expect(screen.getByRole("checkbox", { name: "Review the budget" })).toBe(
    screen.getAllByRole("checkbox")[0],
  );
});
