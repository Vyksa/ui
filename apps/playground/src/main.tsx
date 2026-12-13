import { lazy, Suspense } from "react";
import {
  Catalog,
  Documentation,
  Sample,
  names,
  type ComponentName as Name,
} from "./Catalog";
import { OverlayPreview } from "./OverlayPreview";
import { AdjustmentPreview } from "./AdjustmentPreview";
import { ControlPreview, Usage } from "./ControlPreview";
import { Desk } from "./Desk";
import { useEffect, useState, useRef, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowLeft,
  X,
  Waves,
  Sun,
  Moon,
  Monitor,
  Search,
  Plus,
  Star,
  Trash2,
  Bookmark,
  Check,
  CalendarDays,
  Settings2,
} from "lucide-react";
import {
  Button,
  IconButton,
  Switch,
  Checkbox,
  Card,
  Separator,
  Tooltip,
  Input,
  Textarea,
} from "@vyksa/ui";
import "@vyksa/ui/styles.css";
import "./app.css";
const examples = {
  Checkbox: "<Checkbox defaultChecked>Review budget</Checkbox>",
  Switch: "<Switch defaultChecked>Daily reminders</Switch>",
  Card: "<Card>Today’s tasks</Card>",
  Separator: "<Separator />",
  Tooltip:
    '<Tooltip content="Settings">\n  <IconButton aria-label="Settings"><Settings2 /></IconButton>\n</Tooltip>',
};
function Tasks() {
  const [done, set] = useState([true, false, false]);
  return (
    <div className="stack choices">
      {[
        "Review monthly budget",
        "Plan the week",
        "Book a dentist appointment",
      ].map((task, i) => (
        <Checkbox
          key={task}
          checked={done[i]}
          onCheckedChange={(v) => set(done.map((d, j) => (i === j ? v : d)))}
        >
          <span className={done[i] ? "task done" : "task"}>{task}</span>
        </Checkbox>
      ))}
    </div>
  );
}
function Demo({ name }: { name: Name }) {
  const [saved, save] = useState(false);
  const [active, toggle] = useState<string[]>([]);
  switch (name) {
    default:
      return <Sample name={name} />;
    case "Dialog":
    case "Popover":
    case "DropdownMenu":
    case "Toast":
      return <OverlayPreview name={name} inline />;
    case "Slider":
    case "SegmentedControl":
    case "Select":
      return <AdjustmentPreview name={name} inline />;
    case "Button":
      return (
        <div className="actions">
          <Button
            aria-label="Add task"
            aria-pressed={saved}
            onClick={() => save(!saved)}
          >
            <span className="swap" aria-hidden="true">
              <span>
                <Plus />
                Add task
              </span>
              <span>
                <Check />
                Added
              </span>
            </span>
          </Button>
          <Button
            variant="secondary"
            onClick={() => save(false)}
            disabled={!saved}
          >
            Undo
          </Button>
        </div>
      );
    case "IconButton":
      return (
        <div className="row">
          {Object.entries({
            Favorite: Star,
            Bookmark,
            Schedule: CalendarDays,
          }).map(([label, Icon]) => (
            <IconButton
              key={label}
              aria-label={label}
              aria-pressed={active.includes(label)}
              variant={active.includes(label) ? "primary" : "secondary"}
              onClick={() =>
                toggle(
                  active.includes(label)
                    ? active.filter((v) => v !== label)
                    : [...active, label],
                )
              }
            >
              <Icon />
            </IconButton>
          ))}
        </div>
      );
    case "Checkbox":
      return <Tasks />;
    case "Switch":
      return (
        <div className="stack choices">
          {["Daily reminders", "Calendar sync", "Weekend alerts"].map(
            (label, i) => (
              <Switch className="setting" key={label} defaultChecked={i !== 1}>
                {label}
              </Switch>
            ),
          )}
        </div>
      );
    case "Input":
      return (
        <label>
          Task name
          <Input placeholder="Add a task" />
        </label>
      );
    case "Textarea":
      return (
        <label>
          Notes
          <Textarea placeholder="Add a description…" rows={2} />
        </label>
      );
    case "Card":
      return (
        <Card>
          <strong>Today’s tasks</strong>
          <Separator />
          <Tasks />
        </Card>
      );
    case "Separator":
      return (
        <div>
          Upcoming
          <Separator />
          Completed
        </div>
      );
    case "Tooltip":
      return (
        <div className="row">
          {Object.entries({
            Settings: Settings2,
            "Add event": CalendarDays,
            Delete: Trash2,
          }).map(([label, Icon]) => (
            <Tooltip content={label} key={label}>
              <IconButton
                aria-label={label}
                aria-pressed={active.includes(label)}
                variant={active.includes(label) ? "primary" : "secondary"}
                onClick={() => toggle(active.includes(label) ? [] : [label])}
              >
                <Icon />
              </IconButton>
            </Tooltip>
          ))}
        </div>
      );
  }
}
function Details({ name }: { name: Name }) {
  if (
    name === "Dialog" ||
    name === "Popover" ||
    name === "DropdownMenu" ||
    name === "Toast"
  )
    return <OverlayPreview name={name} />;
  if (name === "Slider" || name === "SegmentedControl" || name === "Select")
    return <AdjustmentPreview name={name} />;
  if (
    name === "Button" ||
    name === "IconButton" ||
    name === "Input" ||
    name === "Textarea"
  )
    return <ControlPreview name={name} />;
  if (!(name in examples)) return null;
  return (
    <>
      <Card>
        <h2>Preview</h2>
        <Demo name={name} />
      </Card>
      <Usage code={examples[name as keyof typeof examples]} />
    </>
  );
}
function Artwork({ pace }: { pace: number }) {
  return (
    <svg
      className="art"
      viewBox="0 -55 640 350"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: 72 }, (_, i) => {
        const t = i / 71;
        return (
          <path
            key={i}
            style={{
              transform:
                "translateY(" + (pace - 1) * Math.sin(t * 5) * 17 + "px)",
            }}
            d={`M-12 ${176 - 60 * t} C 130 ${235 - 245 * t}, 180 ${-160 + 520 * t}, 328 ${108 + 36 * t} S 520 ${290 - 430 * t}, 658 ${38 + 156 * t}`}
          />
        );
      })}
    </svg>
  );
}
function getPage() {
  return names.find((n) => location.hash === "#" + n);
}
const speeds = ["Quick", "Balanced", "Relaxed"];
const themes = { light: Sun, system: Monitor, dark: Moon };
const Gallery = lazy(() => import("./Gallery"));
function App() {
  const [route, navigate] = useState(location.hash);
  const gallery = route === "#Examples" || route.startsWith("#Examples/");

  const [page, set] = useState(getPage);
  const [desk, showDesk] = useState(
    !location.hash || location.hash === "#Desk",
  );
  const [query, search] = useState("");
  const [theme, choose] = useState(localStorage.theme || "system");
  const [compact, density] = useState(localStorage.density === "compact");
  const [pace, changePace] = useState(() =>
    Number(localStorage.vyksaPace ?? 2),
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const filtered = names.filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  function open() {
    search("");
    dialog.current?.showModal();
  }
  useEffect(() => {
    const change = () => {
      navigate(location.hash);
      set(getPage());
      showDesk(!location.hash || location.hash === "#Desk");
      window.scrollTo(0, 0);
    };
    const shortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", shortcut);
    window.addEventListener("hashchange", change);
    return () => {
      window.removeEventListener("hashchange", change);
      window.removeEventListener("keydown", shortcut);
    };
  }, []);
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.vyksaTheme = localStorage.theme = theme;
    root.dataset.vyksaDensity = localStorage.density = compact
      ? "compact"
      : "regular";
    root.style.setProperty("--vyksa-motion", [135, 190, 255][pace] + "ms");
    localStorage.vyksaPace = String(pace);
  }, [theme, compact, pace]);
  return (
    <>
      <header>
        <div className="wrap">
          <a href="#Desk" className="brand">
            <svg width="32" height="28" viewBox="0 0 32 28" aria-hidden="true">
              <path
                fill="currentColor"
                d="M0 2h7l9 23H9zm10 0h7l4 10-3.5 9zm10 0h12L20 26h-3l7-18z"
              />
            </svg>
            Vyksa<span>UI</span>
          </a>
          <div className="views">
            <a aria-current={desk ? "page" : undefined} href="#Desk">
              Desk
            </a>
            <a
              aria-current={!desk && !gallery ? "page" : undefined}
              href="#Overview"
            >
              Components
            </a>
            <a href="#Examples" aria-current={gallery ? "page" : undefined}>
              Examples
            </a>
          </div>
          <button className="finder" onClick={open} aria-label="Find component">
            <Search size={16} />
            <span>Find component</span>
            <kbd aria-hidden data-shortcut="⌘ K" />
          </button>
          <div
            className="segment themes"
            style={
              {
                "--index": Object.keys(themes).indexOf(theme),
              } as React.CSSProperties
            }
          >
            {Object.entries(themes).map(([t, Icon]) => (
              <button
                key={t}
                aria-label={t + " theme"}
                title={t}
                aria-pressed={theme === t}
                onClick={() => choose(t)}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </header>
      <dialog
        ref={dialog}
        aria-label="Find component"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="between">
          <Input
            autoFocus
            type="search"
            aria-label="Search components"
            value={query}
            onChange={(e) => search(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && filtered.length) {
                location.hash = filtered[0];
                dialog.current?.close();
              }
            }}
            placeholder="Search components"
          />
          <IconButton
            aria-label="Close"
            variant="ghost"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </IconButton>
        </div>
        <nav>
          {filtered.map((n) => {
            const Icon = ArrowUpRight;
            return (
              <a key={n} href={"#" + n} onClick={() => dialog.current?.close()}>
                <Icon size={17} />
                {n}
              </a>
            );
          })}
          {!filtered.length && <p>No components found</p>}
        </nav>
      </dialog>
      <div hidden={!desk}>
        <Desk />
      </div>
      {gallery && (
        <Suspense fallback={<p>Loading…</p>}>
          <Gallery route={route} key={route} />
        </Suspense>
      )}
      {!desk && !gallery && (
        <main className="wrap">
          <section className="hero">
            <Artwork pace={pace} />
            {page ? (
              <a className="back" href="#Overview">
                <ArrowLeft size={15} />
                Playground
              </a>
            ) : (
              <div className="eyebrow">
                <i />
                Component library
              </div>
            )}
            <h1 className={(page?.length ?? 0) > 10 ? "long-title" : undefined}>
              {page ?? "Playground"}
            </h1>
            <div className="controls">
              <Waves size={17} />
              Motion
              <div
                className="segment speeds"
                style={{ "--index": pace } as React.CSSProperties}
              >
                {speeds.map((speed, i) => (
                  <button
                    key={speed}
                    onClick={() => changePace(i)}
                    aria-pressed={pace === i}
                  >
                    {speed}
                  </button>
                ))}
              </div>
            </div>
          </section>
          <div className="between toolbar">
            <h2>
              {page ? "Component" : "Components"}
              {!page && <small>{names.length}</small>}
            </h2>
            <Switch
              className="setting"
              checked={compact}
              onCheckedChange={density}
            >
              Compact
            </Switch>
          </div>
          {page ? (
            <Documentation name={page} key={page}>
              {[
                "Dialog",
                "Popover",
                "DropdownMenu",
                "Toast",
                "Select",
                "SegmentedControl",
                "Slider",
                "Button",
                "IconButton",
                "Input",
                "Textarea",
                "Checkbox",
                "Switch",
                "Card",
                "Tooltip",
                "Separator",
              ].includes(page) ? (
                <div className="stack">
                  <Details name={page} />
                </div>
              ) : undefined}
            </Documentation>
          ) : (
            <Catalog render={(name) => <Demo name={name} />} />
          )}
        </main>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
