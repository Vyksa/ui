import {
  render,
  fireEvent,
  screen,
  waitFor,
  cleanup,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect } from "vitest";
import { renderToString } from "react-dom/server";
import * as recipes from "./Recipes";
import reference from "./reference.json";
import { names } from "./Catalog";
import * as ui from "@vyksa/ui";

it("documents every exported component exactly once", () => {
  expect([...names].sort()).toEqual(Object.keys(ui).sort());
  expect([...names].sort()).toEqual(Object.keys(reference).sort());
});
it.each(names)("can server-render all three %s recipes", (name) => {
  for (const index of [1, 2, 3]) {
    const Recipe = recipes[(name + "Example" + index) as keyof typeof recipes];
    expect(() => renderToString(<Recipe />)).not.toThrow();
  }
});

it("returns to the palette launcher after a click that does not focus it", async () => {
  const user = userEvent.setup();
  try {
    render(
      <>
        <button>Previous</button>
        <recipes.CommandPaletteExample1 />
      </>,
    );
    const launcher = screen.getByRole("button", { name: "Commands" });
    screen.getByText("Previous").focus();
    // Safari does not automatically focus buttons on a pointer click.
    fireEvent.click(launcher);
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(document.activeElement).toBe(launcher));
  } finally {
    cleanup();
  }
});
