import { useText } from "./language";
import { lazy, Suspense, useState } from "react";
import { Button, Card, Stack, Text, Flex } from "@vyksa/ui";
import { ArrowUpRight, ArrowLeft, Code2 } from "lucide-react";
import { Usage } from "./ControlPreview";
import "./gallery.css";
import styles from "./gallery.css?raw";
const demos = [
  [
    "Ledger",
    "Budget tracker",
    "Record expenses and filter the ledger.",
    "#184e47",
    "#a1e2b9",
  ],
  [
    "Agenda",
    "Daily calendar",
    "Pick a date and schedule your day.",
    "#ebe0c4",
    "#ba4926",
  ],
  [
    "Studio",
    "Project board",
    "Move work through three stages.",
    "#313047",
    "#d8beff",
  ],
  [
    "Pulse",
    "Drum machine",
    "Program an eight-step loop. Play enables sound.",
    "#1d2224",
    "#ff7738",
  ],
  [
    "Shelf",
    "Reading room",
    "Search books and mark favorites as read.",
    "#6d3328",
    "#ffc28d",
  ],
  [
    "Habit",
    "Habit tracker",
    "Check off your weekly rituals.",
    "#d7e5cd",
    "#215842",
  ],
  [
    "Voyage",
    "Trip planner",
    "Plan dates and check off destinations.",
    "#193758",
    "#ff9f70",
  ],
  [
    "Pigment",
    "Color studio",
    "Mix a scale and copy the CSS variables.",
    "#eecab8",
    "#a63419",
  ],
  [
    "Invoice",
    "Invoice editor",
    "Edit line items and print an invoice.",
    "#dce4ef",
    "#293b5c",
  ],
  [
    "Journal",
    "Notebook",
    "Write and save entries in this browser.",
    "#453d35",
    "#f6de97",
  ],
];
const code = import.meta.glob<string>("./examples/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});
const modules = import.meta.glob<{ default: React.ComponentType }>(
  "./examples/*.tsx",
);
const components = demos.map(([name]) =>
  lazy(modules["./examples/" + name + ".tsx"]),
);
function Print({ index }: { index: number }) {
  const range = (n: number) => Array.from({ length: n }, (_, i) => i);
  return (
    <svg viewBox="0 0 280 140" aria-hidden fill="currentColor">
      {
        [
          range(10).map((i) => (
            <rect
              key={i}
              x={49 + i * 19}
              y={110 - [30, 45, 38, 61, 72, 48, 55, 77, 64, 88][i]}
              width="12"
              height={[30, 45, 38, 61, 72, 48, 55, 77, 64, 88][i]}
              rx="3"
            />
          )),
          range(21).map((i) => (
            <rect
              key={i}
              x={53 + (i % 7) * 26}
              y={32 + Math.floor(i / 7) * 27}
              rx="6"
              width="21"
              height="21"
              opacity={i === 11 ? 1 : 0.3}
            />
          )),
          range(3).map((i) => (
            <g key={i} transform={"translate(" + (58 + i * 57) + ",25)"}>
              <rect width="50" height={70 + i * 11} rx="6" opacity=".23" />
              <rect x="6" y="7" width="38" height={21 + i * 7} rx="4" />
            </g>
          )),
          range(36).map((i) => (
            <rect
              key={i}
              x={33 + i * 6}
              y={70 - 42 * Math.abs(Math.sin(i * 0.39))}
              width="3"
              height={4 + 84 * Math.abs(Math.sin(i * 0.39))}
              rx="2"
            />
          )),
          range(8).map((i) => (
            <rect
              key={i}
              transform={i === 7 ? "rotate(17 206 110)" : undefined}
              x={54 + i * 21}
              y={28 + (i % 3) * 9}
              width="17"
              height={84 - (i % 3) * 9}
              rx="3"
              opacity={0.45 + (i % 3) * 0.25}
            />
          )),
          range(28).map((i) => (
            <circle
              key={i}
              cx={68 + (i % 7) * 24}
              cy={34 + Math.floor(i / 7) * 24}
              r="9"
              opacity={i % 4 === 0 || i % 5 === 0 ? 0.22 : 1}
            />
          )),
          <g>
            <circle cx="158" cy="57" r="36" />
            <path
              d="M25 120 108 44 179 120M130 120 200 68 257 120"
              stroke={demos[index][3]}
              strokeWidth="5"
            />
          </g>,
          range(8).map((i) => (
            <rect
              key={i}
              x={48 + i * 23}
              y="24"
              height="92"
              width="24"
              opacity={(i + 1) / 8}
            />
          )),
          <g>
            <rect x="94" y="14" width="92" height="112" rx="4" opacity=".2" />
            {range(5).map((i) => (
              <rect
                key={i}
                x="108"
                y={33 + i * 16}
                width={i === 4 ? 30 : 62}
                height="4"
                rx="2"
              />
            ))}
          </g>,
          <g fill="none" stroke="currentColor" strokeWidth="3">
            {range(4).map((i) => (
              <path
                key={i}
                transform={"translate(0 " + i * 19 + ")"}
                d="M49 46Q71 18 95 39T144 37T190 37T234 36"
              />
            ))}
          </g>,
        ][index]
      }
    </svg>
  );
}
export default function Gallery({ route }: { route: string }) {
  const t = useText();
  const index = demos.findIndex(([name]) => route === "#Examples/" + name);
  const [source, toggle] = useState(false);
  const App = components[index];
  if (!App)
    return (
      <main className="wrap gallery">
        <h1>{t("Examples")}</h1>
        <p>
          {t(
            "Ten working interfaces built with Vyksa UI. Sample data resets when you leave, except in Journal.",
          )}
        </p>
        <div className="posters">
          {demos.map(([name, title, , bg, ink], i) => (
            <a key={name} href={"#Examples/" + name}>
              <Card>
                <div style={{ background: bg, color: ink }}>
                  <Print index={i} />
                </div>
                <Flex alignItems="center">
                  <strong>{t(name)}</strong>
                  <Text variant="caption">{t(title)}</Text>
                  <ArrowUpRight size={16} />
                </Flex>
              </Card>
            </a>
          ))}
        </div>
      </main>
    );
  const [name, title, description] = demos[index];
  const snippet = code["./examples/" + name + ".tsx"];
  return (
    <main className="wrap gallery">
      <div className="between">
        <a href="#Examples" className="back">
          <ArrowLeft size={15} />
          {t("All examples")}
        </a>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => toggle(!source)}
          aria-pressed={source}
        >
          <Code2 />
          {t("Source")}
        </Button>
      </div>
      <h1>{t(name)}</h1>
      <p>
        {t(title)} · {t(description)}
      </p>
      <div hidden={source} className="example-app">
        <Suspense fallback={<p>{t("Loading…")}</p>}>
          <App />
        </Suspense>
      </div>
      {source && (
        <Stack>
          <Text>
            {t(
              "Import @vyksa/ui/styles.css and the shared gallery.css styles alongside this component.",
            )}
          </Text>
          <Usage code={snippet} />
          <Text variant="heading">{t("Gallery styles")}</Text>
          <Usage code={styles} />
        </Stack>
      )}
    </main>
  );
}
