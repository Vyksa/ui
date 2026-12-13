import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ControlPreview } from "./ControlPreview";

afterEach(cleanup);

it("applies the selected button settings to the preview and example", async () => {
  const user = userEvent.setup();
  const view = render(<ControlPreview name="IconButton" />);
  const button = screen.getByRole("button", { name: "Favorite" });
  await user.click(button);
  await user.click(screen.getByText("danger"));
  await user.click(screen.getByText("lg"));
  await user.click(screen.getByText("Disabled"));
  expect(button.getAttribute("aria-pressed")).toBe("true");
  expect(button.hasAttribute("disabled")).toBe(true);
  expect(view.container.querySelector("pre")?.textContent).toContain(
    'variant="danger" size="lg" disabled',
  );
});
it.each(["Input", "Textarea"] as const)(
  "keeps %s text while toggling validation",
  async (name) => {
    const user = userEvent.setup();
    render(<ControlPreview name={name} />);
    const field = screen.getByRole("textbox") as HTMLInputElement;
    await user.type(field, "Plan");
    await user.click(screen.getByText("Invalid"));
    expect(field.getAttribute("aria-invalid")).toBe("true");
    expect(field.getAttribute("aria-describedby")).toBe(
      screen.getByText("This field is required.").id,
    );
    await user.click(screen.getByText("Invalid"));
    expect(field.value).toBe("Plan");
    expect(field.hasAttribute("aria-describedby")).toBe(false);
  },
);
