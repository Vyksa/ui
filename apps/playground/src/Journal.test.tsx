import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Journal from "./examples/Journal";
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.removeItem("vyksa.journal");
});
function edit() {
  fireEvent.change(screen.getByLabelText("Entry"), {
    target: { value: "A new line" },
  });
  expect(screen.getByDisplayValue("A new line")).toBeTruthy();
}
it.each(["[", "[]", '[{"title":4}]'])(
  "protects unreadable saved notes %s",
  (raw) => {
    localStorage.setItem("vyksa.journal", raw);
    render(<Journal />);
    edit();
    expect(screen.getByRole("status").textContent).toContain("temporary");
    expect(localStorage.getItem("vyksa.journal")).toBe(raw);
  },
);
it("keeps edits visible when storage fills and retries on the next change", () => {
  render(<Journal />);
  vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
    throw Error("Quota");
  });
  edit();
  expect(screen.getByRole("status").textContent).toContain("Save failed");
  fireEvent.change(screen.getByLabelText("Entry title"), {
    target: { value: "Saved" },
  });
  expect(localStorage.getItem("vyksa.journal")).toContain("A new line");
});
it("allows temporary edits when browser storage is blocked", () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw Error("Blocked");
  });
  render(<Journal />);
  edit();
  expect(screen.getByRole("status").textContent).toContain("temporary");
});
