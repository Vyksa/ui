import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog, Popover, DropdownMenu, Toast, Button } from "./index";
afterEach(cleanup);

it.each([Dialog, Popover])(
  "dismisses a titled overlay with Escape and returns keyboard focus",
  async (Overlay) => {
    const user = userEvent.setup();
    render(
      <Overlay.Root>
        <Overlay.Trigger render={<Button>Open</Button>} />
        <Overlay.Content>
          <Overlay.Title>Task settings</Overlay.Title>
          <Overlay.Close render={<Button>Done</Button>} />
        </Overlay.Content>
      </Overlay.Root>,
    );
    const trigger = screen.getByText("Open");
    await user.tab();
    await user.keyboard("{Enter}");
    expect(
      await screen.findByRole("dialog", { name: "Task settings" }),
    ).toBeTruthy();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(document.activeElement).toBe(trigger));
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await user.click(trigger);
    await user.click(await screen.findByText("Done"));
    await waitFor(() =>
      expect(trigger.getAttribute("aria-expanded")).toBe("false"),
    );
  },
);
it("uses arrow keys to select a menu action and returns to the trigger", async () => {
  const user = userEvent.setup();
  const choose = vi.fn();
  render(
    <DropdownMenu.Root>
      <DropdownMenu.Trigger render={<Button>Sort</Button>} />
      <DropdownMenu.Content>
        <DropdownMenu.Item>Date</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item onClick={choose}>Name</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>,
  );
  await user.tab();
  await user.keyboard("{ArrowDown}");
  await screen.findByRole("menu");
  await user.keyboard("{End}{Enter}");
  expect(choose).toHaveBeenCalledOnce();
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByText("Sort")),
  );
});
it("dismisses persistent notifications after invoking their action", async () => {
  const user = userEvent.setup();
  const undo = vi.fn();
  function Sample() {
    const { add } = Toast.useManager();
    return (
      <Button
        onClick={() =>
          add({
            title: "Removed",
            actionProps: { children: "Undo", onClick: undo },
          })
        }
      >
        Remove
      </Button>
    );
  }
  render(
    <Toast.Provider timeout={0}>
      <Sample />
    </Toast.Provider>,
  );
  await user.click(screen.getByText("Remove"));
  await user.click(await screen.findByRole("button", { name: "Undo" }));
  expect(undo).toHaveBeenCalledOnce();
  await waitFor(() =>
    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull(),
  );
});

it("exposes the dismiss control for an unexpanded urgent toast", async () => {
  function Sample() {
    const { add } = Toast.useManager();
    return (
      <Button onClick={() => add({ title: "Offline", priority: "high" })}>
        Notify
      </Button>
    );
  }
  const user = userEvent.setup();
  render(
    <Toast.Provider timeout={0}>
      <Sample />
    </Toast.Provider>,
  );
  await user.click(screen.getByText("Notify"));
  expect(
    await screen.findByRole("alertdialog", { name: "Offline" }),
  ).toBeTruthy();
  const close = screen.getByRole("button", { name: "Dismiss notification" });
  await user.click(close);
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
});
