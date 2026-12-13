import { chromium } from "playwright-core";
import { build, preview } from "vite";
import react from "@vitejs/plugin-react";
import assert from "node:assert/strict";

const config = {
  root: "apps/playground/audit",
  configFile: false,
  plugins: [react()],
  logLevel: "error",
  preview: { host: "127.0.0.1", port: 0 },
};
await build(config);
const server = await preview(config);
let browser;
const results = [];
async function measure(page, scenario) {
  // Locate individual runs, not whole controls. An edge highlight can be far from the label.
  const runs = await page.evaluate((scenario) => {
    const runs = [];
    for (const el of document.querySelectorAll("body *")) {
      if (scenario.includes("Tooltip") && !el.closest("[role=tooltip]"))
        continue;
      if (
        el.closest(
          "h1,#before,#after,[disabled],[inert],[aria-disabled=true],[data-disabled],[aria-hidden=true]",
        )
      )
        continue;
      const field = el.matches("input:not([type=hidden]),textarea");
      const nodes = field
        ? [el]
        : Array.from(el.childNodes).filter(
            (n) => n.nodeType === 3 && n.textContent.trim(),
          );
      if (!nodes.length) continue;
      const cs = getComputedStyle(
        el,
        field && !el.value ? "::placeholder" : null,
      );
      let brightness = 1,
        opacity = 1;
      for (let parent = el; parent; parent = parent.parentElement) {
        const style = getComputedStyle(parent);
        brightness *= Number(
          style.filter.match(/brightness\(([\d.]+)\)/)?.[1] ?? 1,
        );
        opacity *= Number(style.opacity);
      }
      if (!opacity) continue;
      const color = cs.color.match(/[\d.]+/g).map(Number);
      for (const node of nodes) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const rects = field
          ? [el.getBoundingClientRect()]
          : range.getClientRects();
        for (const r of rects) {
          if (
            r.width <= 1 ||
            r.height <= 1 ||
            r.bottom < 0 ||
            r.top >= innerHeight
          )
            continue;
          if (
            !el.contains(
              document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
            )
          )
            continue;
          runs.push({
            text: field ? el.value || el.placeholder : node.textContent.trim(),
            x: r.x,
            y: r.y,
            right: r.right,
            bottom: r.bottom,
            fg: color.slice(0, 3).map((v) => Math.round(v * brightness)),
            alpha: (color[3] ?? 1) * opacity,
          });
        }
      }
    }
    return runs;
  }, scenario);
  // Change glyph paint only, leaving shadows, filters, geometry and backdrop blur intact.
  const shots = [];
  for (const ink of ["transparent", "black", "white"]) {
    const css = await page.addStyleTag({
      content:
        "* , *::placeholder { -webkit-text-fill-color:" +
        ink +
        " !important; caret-color: transparent!important }",
    });
    shots.push((await page.screenshot()).toString("base64"));
    await css.evaluate((e) => e.remove());
  }
  const samples = await page.evaluate(
    async ({ shots, runs }) => {
      const [bg, black, white] = await Promise.all(
        shots.map(async (data) => {
          const img = new Image();
          img.src = "data:image/png;base64," + data;
          await img.decode();
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const c = canvas.getContext("2d");
          c.drawImage(img, 0, 0);
          return c.getImageData(0, 0, img.width, img.height);
        }),
      );
      const lum = (rgb) =>
        rgb.reduce((l, c, i) => {
          const v = c / 255;
          return (
            l +
            [0.2126, 0.7152, 0.0722][i] *
              (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
          );
        }, 0.05);
      const samples = [];
      for (const r of runs) {
        let min = Infinity,
          back;
        for (
          let y = Math.max(0, Math.floor(r.y));
          y < Math.min(bg.height, r.bottom);
          y++
        )
          for (
            let x = Math.max(0, Math.floor(r.x));
            x < Math.min(bg.width, r.right);
            x++
          ) {
            const i = 4 * (y * bg.width + x);
            // Black/white differences locate glyphs, including antialiased edges.
            if (white.data[i] - black.data[i] < 24) continue;
            const paper = Array.from(bg.data.slice(i, i + 3));
            const ink = r.fg.map(
              (v, k) => r.alpha * v + (1 - r.alpha) * paper[k],
            );
            const ratio = lum(ink) / lum(paper);
            const contrast = Math.max(ratio, 1 / ratio);
            if (contrast < min) {
              min = contrast;
              back = paper;
            }
          }
        if (back)
          samples.push({ text: r.text, ratio: min, fg: r.fg, bg: back });
      }
      return samples;
    },
    { shots, runs },
  );
  assert(samples.length, scenario + " no visible text sampled");
  for (const sample of samples) results.push({ scenario, ...sample });
}
try {
  browser = await chromium.launch({ channel: "chrome" });
  for (const theme of ["light", "dark"]) {
    const p = await browser.newPage({
      viewport: { width: 640, height: 960 },
      deviceScaleFactor: 1,
      colorScheme: theme,
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(4000);
    for (const name of [
      "Button",
      "ButtonGroup",
      "Toggle",
      "SegmentedControl",
      "Select",
      "ScrollArea",
      "Combobox",
      "CommandPalette",
      "Dialog",
      "Drawer",
      "DropdownMenu",
      "Popover",
      "Toast",
      "Tooltip",
      "Boundaries",
    ]) {
      await p.goto(server.resolvedUrls.local[0] + "#" + name);
      await p.getByRole("heading", { level: 1, name, exact: true }).waitFor();
      const first = p.locator("article").first();
      const button = first.locator("button").first();
      const check = async (state) => {
        await p.waitForTimeout(100);
        await measure(p, [theme, name, state].join(" "));
      };
      if (theme === "dark")
        await p.evaluate(
          () => (document.documentElement.dataset.vyksaDensity = "compact"),
        );
      if (name !== "Tooltip") await check("rest");
      if (["Button", "ButtonGroup", "Toggle"].includes(name)) {
        await button.hover();
        await check("hover");
        await p.mouse.down();
        await check("pressed");
        await p.mouse.up();
        if (name === "Toggle") await check("on");
      } else if (name === "Tooltip") {
        await button.hover();
        await p.getByRole("tooltip").waitFor();
        await check("visible");
        for (const background of [
          "white",
          "black",
          "repeating-linear-gradient(45deg, black 0 4px, white 4px 8px)",
        ]) {
          await p.evaluate(
            (bg) => (document.body.style.background = bg),
            background,
          );
          await check("over " + background);
        }
        await p.evaluate(() => (document.body.style.background = ""));
      } else if (name === "Combobox") {
        await first.getByRole("combobox").fill("Po");
        await p.keyboard.press("ArrowDown");
        await check("filtered");
      } else if (name === "Boundaries") {
        await p.getByText("Notify", { exact: true }).click();
        await check("urgent");
      } else if (name === "SegmentedControl") {
        await first.getByRole("radio").last().click();
        await check("selected");
      } else if (name !== "ScrollArea") {
        await button.press("Enter");
        await check("open");
      }
      await p.keyboard.press("Escape");
      await p.mouse.move(0, 0);
    }
    await p.close();
  }
  const sorted = results.sort((a, b) => a.ratio - b.ratio);
  for (const theme of ["light", "dark"]) {
    const seen = new Set();
    for (const item of sorted.filter((r) => r.scenario.startsWith(theme))) {
      const name = item.scenario.split(" ")[1];
      if (!seen.has(name))
        console.log(item.scenario, item.text, item.ratio.toFixed(3));
      seen.add(name);
    }
  }
  console.log(results.length, "text runs");
  const failures = results.filter((s) => s.ratio < 4.5);
  if (failures.length) {
    console.error(failures.slice(0, 12));
    process.exitCode = 1;
  }
} finally {
  await browser?.close();
  await server.close();
}
