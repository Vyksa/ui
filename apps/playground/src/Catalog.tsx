import { useText, useRussian } from "./language";
import { useState, type ReactNode } from "react";
import { Card, Tabs, Stack, Text, Button, Grid } from "@vyksa/ui";
import { ArrowUpRight } from "lucide-react";
import { Usage } from "./ControlPreview";
import * as recipes from "./Recipes";
import source from "./Recipes.tsx?raw";
import descriptions from "./descriptions.ru.json";
import reference from "./reference.json";
export type ComponentName = keyof typeof reference;
export const groups = {
  Dates: ["Calendar", "DatePicker", "TimePicker", "DateRangePicker"],
  Forms: [
    "Field",
    "RadioGroup",
    "Combobox",
    "FileUpload",
    "ColorPicker",
    "Input",
    "Textarea",
    "Checkbox",
    "Switch",
    "Slider",
    "Select",
    "SegmentedControl",
  ],
  Actions: ["Button", "IconButton", "ButtonGroup", "Toggle"],
  Navigation: [
    "Tabs",
    "Breadcrumbs",
    "Pagination",
    "Sidebar",
    "NavigationMenu",
    "CommandPalette",
  ],
  Overlays: [
    "Dialog",
    "Drawer",
    "Popover",
    "DropdownMenu",
    "ContextMenu",
    "Tooltip",
    "Toast",
  ],
  Data: ["Table", "DataTable", "Card", "Avatar", "Badge", "Accordion"],
  Feedback: ["Alert", "Progress", "Spinner", "Skeleton", "EmptyState"],
  Localization: ["I18nProvider"],
  Layout: [
    "Stack",
    "Flex",
    "Grid",
    "Container",
    "Separator",
    "ScrollArea",
    "Text",
  ],
} satisfies Record<string, ComponentName[]>;
export const names = Object.values(groups).flat();
// The code tab displays the same named functions that TypeScript checks and React renders.
const sources = source.split(/(?=^export function )/m);
function example(name: ComponentName, n: number) {
  const key = (name + "Example" + n) as keyof typeof recipes;
  const Example = recipes[key];
  const body = sources
    .find((s) => s.startsWith("export function " + key + "("))!
    .trim();
  const imports = names.filter((x) =>
    new RegExp("<" + x + "[.\\s/>]").test(body),
  );
  const icons = ["Plus", "X", "Check"].filter((x) =>
    body.includes("<" + x + " "),
  );
  return {
    Example,
    code: [
      body.includes("useState") ? 'import {useState} from "react"' : "",
      icons.length
        ? "import { " + icons.join(", ") + ' } from "lucide-react"'
        : "",
      "import { " + imports.join(", ") + ' } from "@vyksa/ui"',
      'import "@vyksa/ui/styles.css"',
      body,
    ]
      .filter(Boolean)
      .join("\n"),
  };
}
export function Sample({ name }: { name: ComponentName }) {
  const { Example } = example(name, 1);
  return <Example />;
}
function Recipe({ name, index }: { name: ComponentName; index: number }) {
  const { Example, code } = example(name, index);
  return (
    <div className="recipe">
      <Card className="recipe-demo">
        <Example />
      </Card>
      <Usage code={code} />
    </div>
  );
}
export function Documentation({
  name,
  children,
}: {
  name: ComponentName;
  children?: ReactNode;
}) {
  const t = useText();
  const ru = useRussian();
  const info = reference[name];
  return (
    <Tabs
      label={ru ? "Документация " + name : name + " documentation"}
      items={[
        {
          value: "demo",
          label: t("Preview"),
          content: children ?? <Recipe name={name} index={1} />,
        },
        {
          value: "examples",
          label: t("Examples"),
          content: (
            <Stack>
              {[1, 2, 3].map((i) => (
                <Recipe name={name} index={i} key={i} />
              ))}
            </Stack>
          ),
        },
        {
          value: "api",
          label: "API",
          content: (
            <Card>
              <Stack>
                <Text>{ru ? descriptions[name] : info.description}</Text>
                {info.entries.map((p) => (
                  <div className="property" key={p.name}>
                    <strong>
                      {p.name}
                      {p.required ? " *" : ""}
                    </strong>
                    <code>{p.type}</code>
                  </div>
                ))}
                <Text variant="caption">
                  {t("* Required. Standard native attributes are abbreviated.")}
                </Text>
              </Stack>
            </Card>
          ),
        },
      ]}
    />
  );
}
export function Catalog({
  render,
}: {
  render: (name: ComponentName) => ReactNode;
}) {
  const t = useText();
  const ru = useRussian();
  const [category, set] = useState("All");
  return (
    <>
      <div className="filters">
        {["All", ...Object.keys(groups), "Foundations"].map((g) => (
          <Button
            size="sm"
            key={g}
            aria-pressed={category === g}
            onClick={() => set(g)}
            variant={category === g ? "primary" : "ghost"}
          >
            {t(g)}
          </Button>
        ))}
      </div>
      {category === "Foundations" ? (
        <Foundations />
      ) : (
        <div className="grid">
          {(category === "All"
            ? names
            : groups[category as keyof typeof groups]
          ).map((name) => (
            <Card key={name}>
              <h2>
                <a href={"#" + name}>
                  <span>
                    {name}
                    {ru && <small className="translation">{t(name)}</small>}
                  </span>
                  <ArrowUpRight size={17} />
                </a>
              </h2>
              <div className="sample">{render(name)}</div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
function Foundations() {
  const t = useText();
  return (
    <Stack>
      <Grid>
        {["accent", "surface", "bg", "text", "muted", "border", "fill"].map(
          (color) => (
            <Card key={color}>
              <div
                style={{
                  background: "var(--vyksa-color-" + color + ")",
                  height: 62,
                  borderRadius: 8,
                }}
              />
              <code>--vyksa-color-{color}</code>
            </Card>
          ),
        )}
      </Grid>
      <Card>
        <Stack>
          <Text variant="heading">{t("Typography and motion")}</Text>
          <Text>
            {t("System type · 14px body · 13px caption · 20px heading")}
          </Text>
          <Text variant="number">0123456789</Text>
          <Text>
            {t("4px spacing scale · 8px and 14px corners · 255ms Relaxed")}
          </Text>
          <Text variant="caption">
            {t("Lucide icons use currentColor and a 2px stroke by default.")}
          </Text>
        </Stack>
      </Card>
    </Stack>
  );
}
