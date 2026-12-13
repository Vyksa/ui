import { build, preview } from "vite";
import react from "@vitejs/plugin-react";
import { chromium } from "playwright-core";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import * as library from "../packages/ui/dist/index.js";

const config = {
  root: "apps/playground/audit",
  configFile: false,
  plugins: [react()],
  logLevel: "error",
  preview: { host: "127.0.0.1", port: 0, open: false },
};
const names = [...Object.keys(library), "Boundaries"];
const filter = process.argv.slice(2);
for (const name of filter) assert(names.includes(name), name);
await build(config);
const server = await preview(config);
const failures = new Set();
const manual = new Map();
let scans = 0;
function fail(message) {
  if (!failures.has(message)) console.error(message);
  failures.add(message);
}
async function run(browser, theme) {
  const p = await browser.newPage({
    colorScheme: theme,
    locale: "en-US",
    reducedMotion: theme === "dark" ? "reduce" : "no-preference",
    viewport: { width: theme === "dark" ? 360 : 1120, height: 840 },
  });
  p.setDefaultTimeout(2600);
  p.on("pageerror", (error) => fail(error.message));
  await p.addInitScript({
    path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  });
  const press = (key) => p.keyboard.press(key);
  const role = (r) => p.getByRole(r).first();
  const recipe = (i) => p.locator("article").nth(i);
  const first = recipe(0);
  const focus = async (el) => {
    await el.focus();
    assert(
      await el.evaluate((e) => document.activeElement === e),
      "cannot focus " + el,
    );
  };
  for (const name of filter.length ? filter : names) {
    console.log(theme, name);
    const prefix = theme + " " + name;
    let state = "default";
    async function scan(label) {
      state = label;
      // Let finite transitions settle without waiting for looping spinners.
      await p.evaluate(async () => {
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
        await Promise.allSettled(
          document
            .getAnimations()
            .filter((a) => a.effect?.getTiming().iterations !== Infinity)
            .map((a) => a.finished),
        );
      });
      const { issues, incomplete } = await p.evaluate(async () => {
        const result = await window.axe.run();
        return {
          incomplete: result.incomplete.map((v) => v.id),
          issues: result.violations.map((v) => [
            v.id,
            v.nodes[0].html.slice(0, 115),
            v.nodes[0].failureSummary?.slice(0, 175),
          ]),
        };
      });
      for (const rule of incomplete) {
        if (!manual.has(rule)) manual.set(rule, new Set());
        manual.get(rule).add(name);
      }
      scans++;
      for (const issue of issues)
        fail(prefix + " " + label + " " + issue.join(" "));
      if (
        await p.evaluate(
          () => !!document.activeElement.closest("[inert],[aria-hidden=true]"),
        )
      )
        fail(prefix + " hidden focus " + label);
    }
    try {
      await p.goto(server.resolvedUrls.local[0] + "#" + name);
      await p.getByRole("heading", { level: 1, name, exact: true }).waitFor();
      if (theme === "dark")
        await p.evaluate(
          () => (document.documentElement.dataset.vyksaDensity = "compact"),
        );
      await scan("initial");
      if (name === "Tooltip") {
        await p.locator("#before").focus();
        await press("Tab");
        await role("tooltip").waitFor();
        await scan("keyboard tooltip");
        await press("Escape");
        await role("tooltip").waitFor({ state: "hidden" });
      }
      const overlays = {
        Dialog: "dialog",
        Drawer: "dialog",
        Popover: "dialog",
        CommandPalette: "dialog",
        ContextMenu: "menu",
        DropdownMenu: "menu",
        Tooltip: "tooltip",
        Toast: "button",
        DatePicker: "dialog",
        DateRangePicker: "dialog",
        Select: "listbox",
      };
      if (name in overlays) {
        for (
          let j = 0;
          j < (name === "DatePicker" || name === "Select" ? 2 : 3);
          j++
        ) {
          state = "open " + (j + 1);
          const trigger =
            name === "ContextMenu"
              ? recipe(j).getByRole("group")
              : recipe(j).locator("button").first();
          const popup =
            name === "Toast"
              ? p.getByRole("button", { name: "Dismiss notification" })
              : role(overlays[name]);
          const open = async () => {
            if (name === "Tooltip") await trigger.hover();
            else if (name === "ContextMenu" && j === 1)
              await trigger.click({ button: "right" });
            else {
              await trigger.scrollIntoViewIfNeeded();
              await focus(trigger);
              await press(name === "ContextMenu" ? "Shift+F10" : "Enter");
            }
            await popup.waitFor();
            await p.waitForFunction(
              () => !document.querySelector("[data-starting-style]"),
            );
          };
          await open();
          await scan(state);
          if (name === "CommandPalette") {
            await role("combobox").fill("Se");
            await press("ArrowDown");
            await scan("filtered");
            await role("combobox").fill("zzz");
            await p.getByText("No matching commands").waitFor();
            await scan("empty");
            assert.equal(
              await role("combobox").getAttribute("aria-expanded"),
              "false",
            );
            assert.equal(await p.getByRole("listbox").count(), 0);
          }
          if (["Dialog", "Drawer", "CommandPalette"].includes(name)) {
            for (const key of ["Tab", "Tab", "Tab", "Shift+Tab"]) {
              await press(key);
              await p.waitForFunction(
                (e) => e.contains(document.activeElement),
                await popup.elementHandle(),
                { timeout: 500 },
              );
            }
          }
          if (["Dialog", "Drawer", "Popover"].includes(name) && j < 2) {
            await popup.getByRole(j === 0 ? "checkbox" : "switch").click();
            await scan("toggled " + j);
          }
          if (["DropdownMenu", "ContextMenu", "Select"].includes(name)) {
            await press("End");
            await scan("highlighted " + j);
          }
          if (name === "DateRangePicker" && j === 0) {
            await press("Enter");
            await press("ArrowRight");
            await scan("partial range");
          }
          if (name === "Toast") {
            await focus(popup);
            await press("Enter");
          } else await press("Escape");
          await popup.waitFor({ state: "hidden" });
          if (name === "Tooltip") await p.mouse.move(0, 0);
          else if (name !== "Toast" && !(name === "ContextMenu" && j === 1)) {
            await p.waitForFunction(
              (e) => e === document.activeElement,
              await trigger.elementHandle(),
            );
          }
          if (j === 0) {
            await scan("dismissed");
            if (name === "Popover") {
              for (const key of ["Tab", "Shift+Tab"]) {
                await open();
                await p.waitForFunction(
                  (e) => e.contains(document.activeElement),
                  await popup.elementHandle(),
                );
                // Tab through the panel, including both portal boundaries.
                await press(key);
                await scan("inside " + key);
                await press(key);
                await popup.waitFor({ state: "hidden" });
                const destination =
                  key === "Tab"
                    ? recipe(1).locator("button").first()
                    : p.locator("#before");
                await p.waitForFunction(
                  (e) => e === document.activeElement,
                  await destination.elementHandle(),
                );
                await scan("outside " + key);
              }
            }
            if (
              [
                "ContextMenu",
                "DropdownMenu",
                "Select",
                "CommandPalette",
                "DatePicker",
                "DateRangePicker",
              ].includes(name)
            ) {
              await open();
              await scan("reopened");
              await press("ArrowDown");
              await scan("navigated");
              await press("Enter");
              if (name === "DateRangePicker") {
                await press("ArrowRight");
                await press("Enter");
              }
              await popup.waitFor({ state: "hidden" });
              await scan("committed");
              if (name === "DropdownMenu" || name === "Select") {
                for (const key of ["Tab", "Shift+Tab"]) {
                  await open();
                  await press(key);
                  await popup.waitFor({ state: "hidden" });
                  const destination =
                    key === "Tab"
                      ? recipe(1).locator("button").first()
                      : trigger;
                  await p.waitForFunction(
                    (e) => e === document.activeElement,
                    await destination.elementHandle(),
                  );
                  await scan("focus transfer " + key);
                }
              }
            }
          }
        }
      }

      const button = first.locator("button").first();
      const attr = async (el, key, value) =>
        assert.equal(await el.getAttribute(key), value, key);
      const active = async (el) =>
        assert(
          await el.evaluate((e) => document.activeElement === e),
          name + " lost focus",
        );
      switch (name) {
        case "Button":
        case "IconButton":
        case "ButtonGroup":
        case "Toggle": {
          for (let j = 0; j < 3; j++) {
            const b = recipe(j).locator("button").first();
            await b.hover();
            await scan("hover " + j);
            await focus(b);
            await p.keyboard.down("Space");
            try {
              await scan("pressed " + j);
            } finally {
              await p.keyboard.up("Space");
            }
            await scan("released " + j);
          }
          break;
        }
        case "Checkbox":
        case "Switch":
        case "Card": {
          const el = role(name === "Checkbox" ? "checkbox" : "switch");
          await focus(el);
          if (name === "Checkbox")
            await attr(p.getByRole("checkbox").nth(1), "aria-checked", "mixed");
          const original = await el.getAttribute("aria-checked");
          await press("Space");
          await attr(el, "aria-checked", String(original !== "true"));
          await scan("toggled");
          await press("Space");
          await attr(el, "aria-checked", original);
          await scan("restored");
          break;
        }
        case "RadioGroup":
        case "SegmentedControl": {
          const radios = first.getByRole("radio");
          await focus(radios.first());
          await press("ArrowRight");
          await attr(radios.last(), "aria-checked", "true");
          await scan("selected");
          await press("ArrowLeft");
          await attr(radios.first(), "aria-checked", "true");
          break;
        }
        case "Slider": {
          const slider = role("slider");
          await focus(slider);
          for (const key of ["Home", "End", "ArrowLeft"]) {
            await press(key);
            await scan(key);
            assert.equal(
              await slider.inputValue(),
              { Home: "0", End: "100", ArrowLeft: "99" }[key],
            );
          }
          break;
        }
        case "Input":
        case "Textarea":
        case "Field": {
          const el = first.locator("input,textarea");
          await focus(el);
          await scan("focus");
          await el.fill("sample");
          await scan("edited");
          await el.fill("");
          await press("Tab");
          await scan("cleared");
          break;
        }
        case "FileUpload": {
          const file = {
            name: "receipt.jpg",
            mimeType: "image/jpeg",
            buffer: Buffer.from("fixture"),
          };
          await first.locator("input").setInputFiles(file);
          await recipe(2)
            .locator("input")
            .setInputFiles([file, { ...file, name: "another.jpg" }]);
          await scan("selected");
          await first.locator("input").setInputFiles([]);
          await scan("cleared");
          break;
        }
        case "ColorPicker": {
          await first.locator("input").fill("#123456");
          await recipe(2).locator("input").fill("#eeeeee");
          await scan("changed");
          break;
        }
        case "Tabs": {
          await focus(button);
          await press("ArrowRight");
          await press("Enter");
          await attr(first.getByRole("tab").nth(1), "aria-selected", "true");
          await scan("changed tab");
          await press("End");
          await press("Enter");
          await scan("last tab");
          break;
        }
        case "Accordion": {
          await button.press("Enter");
          await attr(button, "aria-expanded", "true");
          await scan("expanded");
          await button.press("Space");
          await attr(button, "aria-expanded", "false");
          for (const b of await recipe(1).getByRole("button").all())
            await b.press("Enter");
          assert.equal(
            await recipe(1).locator("[aria-expanded=true]").count(),
            2,
          );
          await scan("multiple expanded");
          break;
        }
        case "Breadcrumbs":
        case "NavigationMenu":
        case "Sidebar": {
          const link = role("link");
          await focus(link);
          await link.hover();
          await scan("hover and focus");
          break;
        }
        case "ScrollArea": {
          const region = role("region");
          await focus(region);
          await press("End");
          await p.waitForFunction(
            (e) => e.scrollTop > 0,
            await region.elementHandle(),
          );
          await scan("scrolled");
          break;
        }
        case "Pagination": {
          const next = first.getByRole("button", { name: "Next page" });
          for (let i = 0; i < 5; i++) await next.press("Enter");
          await scan("end");
          assert(
            (await next.isDisabled()) ||
              (await next.getAttribute("aria-disabled")) === "true",
          );
          assert(
            await first.evaluate((e) => e.contains(document.activeElement)),
            "focus lost at page limit",
          );
          break;
        }
        case "DataTable": {
          const header = role("columnheader");
          for (const order of ["ascending", "descending"]) {
            await header.getByRole("button").press("Enter");
            await attr(header, "aria-sort", order);
            await scan(order);
          }
          await first.getByRole("button", { name: "Next page" }).press("Enter");
          await scan("page two");
          const search = role("searchbox");
          await search.fill("ink");
          await scan("filtered");
          await search.fill("zzz");
          await first.getByText("No matching rows").waitFor();
          await scan("empty");
          await search.fill("");
          await scan("reset");
          break;
        }
        case "Table":
          await first.locator("td").first().hover();
          await scan("hover");
          break;
        case "Combobox": {
          const input = role("combobox");
          await input.fill("Po");
          await role("option").waitFor();
          await press("ArrowDown");
          await scan("filtered");
          await press("Enter");
          assert.equal(await input.inputValue(), "Porto");
          await scan("selected");
          await input.fill("zzz");
          await p.getByText("No results").waitFor();
          await scan("no results");
          await attr(input, "aria-expanded", "false");
          assert.equal(await p.getByRole("listbox").count(), 0);
          await press("Escape");
          await active(input);
          await input.fill("Par");
          await press("Tab");
          await attr(input, "aria-expanded", "false");
          await scan("tab away");
          break;
        }
        case "Calendar": {
          const day = first.locator('[role=grid] [tabindex="0"]').first();
          await focus(day);
          await press("ArrowRight");
          await press("Enter");
          await scan("chosen");
          await first.getByRole("button", { name: "Next month" }).click();
          await scan("next month");
          await first.getByRole("button", { name: "Previous month" }).click();
          await scan("previous month");
          break;
        }
        case "DatePicker":
        case "DateRangePicker":
        case "TimePicker": {
          const spin = role("spinbutton");
          await focus(spin);
          await press("ArrowUp");
          await scan("increment");
          await press("Backspace");
          await scan("incomplete");
          await press("Tab");
          break;
        }
        case "Boundaries": {
          const enabled = first.getByRole("tab").first();
          await focus(enabled);
          await press("ArrowRight");
          const disabled = first.getByRole("tab").nth(1);
          await active(disabled);
          await attr(disabled, "aria-disabled", "true");
          await press("Enter");
          await attr(enabled, "aria-selected", "true");
          await scan("disabled tab focused");
          await press("ArrowRight");
          const last = first.getByRole("tab").last();
          await active(last);
          await press("Enter");
          await attr(last, "aria-selected", "true");
          await scan("next enabled tab");
          const wide = first
            .getByRole("table", { name: "Overflow" })
            .locator("..");
          await attr(wide, "tabindex", "0");
          await focus(wide);
          await press("ArrowRight");
          await p.waitForFunction(
            (e) => e.scrollLeft > 0,
            await wide.elementHandle(),
          );
          await scan("horizontal scroll");

          await recipe(1).getByRole("button", { name: "Submit" }).click();
          await p.locator("[data-invalid]").first().waitFor();
          await scan("validation errors");
          const notify = first.getByRole("button", { name: "Notify" });
          await notify.click();
          await p.getByRole("button", { name: "Retry" }).waitFor();
          await scan("high priority");
          await notify.click();
          await notify.click();
          await scan("stack limit");
          await p.getByRole("button", { name: "Retry" }).first().press("Enter");
          await scan("toast action");
          break;
        }
      }
    } catch (e) {
      fail(prefix + " " + state + " " + e.message.slice(0, 255));
      await p.reload();
    }
  }
  await p.close();
}
let browser;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true });
  for (const theme of ["light", "dark"]) await run(browser, theme);
  for (const [rule, components] of manual)
    console.log("Needs review", rule, [...components].join(", "));
  console.log(scans + " axe scans, " + failures.size + " failures");
  if (failures.size) process.exitCode = 1;
} finally {
  await browser?.close();
  await server.close();
}
