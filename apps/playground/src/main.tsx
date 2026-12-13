import {
  Language,
  browserLanguage,
  savedLanguage,
  rememberLanguage,
  useRussian,
  useText,
} from "./language";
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
  I18nProvider,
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

function Tasks() {
  const t = useText();
  const [done, set] = useState([true, false, false]);
  return (
    <div className="stack choices">
      {[
        t("Review monthly budget"),
        t("Plan the week"),
        t("Book a dentist appointment"),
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
  const t = useText();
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
            aria-label={t("Add task")}
            aria-pressed={saved}
            onClick={() => save(!saved)}
          >
            <span className="swap" aria-hidden="true">
              <span>
                <Plus />
                {t("Add task")}
              </span>
              <span>
                <Check />
                {t("Added")}
              </span>
            </span>
          </Button>
          <Button
            variant="secondary"
            onClick={() => save(false)}
            disabled={!saved}
          >
            {t("Undo")}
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
              aria-label={t(label)}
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
          {[t("Daily reminders"), t("Calendar sync"), t("Weekend alerts")].map(
            (label, i) => (
              <Switch className="setting" key={i} defaultChecked={i !== 1}>
                {label}
              </Switch>
            ),
          )}
        </div>
      );
    case "Input":
      return (
        <label>
          {t("Task name")}
          <Input placeholder={t("Add a task")} />
        </label>
      );
    case "Textarea":
      return (
        <label>
          {t("Notes")}
          <Textarea placeholder={t("Add a description…")} rows={2} />
        </label>
      );
    case "Card":
      return (
        <Card>
          <strong>{t("Today’s tasks")}</strong>
          <Separator />
          <Tasks />
        </Card>
      );
    case "Separator":
      return (
        <div>
          {t("Upcoming")}
          <Separator />
          {t("Completed")}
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
            <Tooltip content={t(label)} key={label}>
              <IconButton
                aria-label={t(label)}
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
  const t = useText();
  const examples = {
    Checkbox: `<Checkbox defaultChecked>${t("Review budget")}</Checkbox>`,
    Switch: `<Switch defaultChecked>${t("Daily reminders")}</Switch>`,
    Card: `<Card>${t("Today’s tasks")}</Card>`,
    Separator: `<Separator />`,
    Tooltip: `<Tooltip content="${t("Settings")}">\n  <IconButton aria-label="${t("Settings")}"><Settings2 /></IconButton>\n</Tooltip>`,
  };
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
        <h2>{t("Preview")}</h2>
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
function detectLanguage() {
  return browserLanguage(
    navigator.languages?.length ? navigator.languages : [navigator.language],
  );
}

function Playground() {
  const [preference, setPreference] = useState(savedLanguage);
  const [detected, setDetected] = useState(detectLanguage);
  const language = preference ?? detected;

  useEffect(() => {
    if (preference) return;
    const update = () => setDetected(detectLanguage());
    window.addEventListener("languagechange", update);
    return () => window.removeEventListener("languagechange", update);
  }, [preference]);

  function changeLanguage(next: Language) {
    setPreference(next);
    rememberLanguage(next);
  }

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.title =
      "Vyksa UI · " + (language === "ru" ? "Песочница" : "Playground");
  }, [language]);
  return (
    <Language.Provider value={language}>
      <I18nProvider locale={language === "ru" ? "ru-RU" : "en-US"}>
        <App changeLanguage={changeLanguage} />
      </I18nProvider>
    </Language.Provider>
  );
}
function App({
  changeLanguage,
}: {
  changeLanguage: (language: Language) => void;
}) {
  const ru = useRussian();
  const t = useText();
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
    [name, t(name)].some((label) =>
      label.toLowerCase().includes(query.trim().toLowerCase()),
    ),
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
      if (
        (e.metaKey || e.ctrlKey) &&
        (e.key.toLowerCase() === "k" || e.code === "KeyK")
      ) {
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
              {t("Desk")}
            </a>
            <a
              aria-current={!desk && !gallery ? "page" : undefined}
              href="#Overview"
            >
              {t("Components")}
            </a>
            <a href="#Examples" aria-current={gallery ? "page" : undefined}>
              {t("Examples")}
            </a>
          </div>
          <button
            className="finder"
            onClick={open}
            aria-label={t("Find component")}
          >
            <Search size={16} />
            <span>{t("Find component")}</span>
            <kbd aria-hidden data-shortcut="⌘ K" />
          </button>
          <button
            className="language"
            lang={ru ? "en" : "ru"}
            aria-label={ru ? "Switch to English" : "Переключить на русский"}
            title={ru ? "English" : "Русский"}
            onClick={() => changeLanguage(ru ? "en" : "ru")}
          >
            {ru ? "EN" : "RU"}
          </button>
          <div
            className="segment themes"
            style={
              {
                "--index": Object.keys(themes).indexOf(theme),
              } as React.CSSProperties
            }
          >
            {Object.entries(themes).map(([mode, Icon]) => (
              <button
                key={mode}
                aria-label={t(mode + " theme")}
                title={t(mode)}
                aria-pressed={theme === mode}
                onClick={() => choose(mode)}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </header>
      <dialog
        ref={dialog}
        aria-label={t("Find component")}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="between">
          <Input
            autoFocus
            type="search"
            aria-label={t("Search components")}
            value={query}
            onChange={(e) => search(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && filtered.length) {
                location.hash = filtered[0];
                dialog.current?.close();
              }
            }}
            placeholder={t("Search components")}
          />
          <IconButton
            aria-label={t("Close")}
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
                {ru && <small>{t(n)}</small>}
              </a>
            );
          })}
          {!filtered.length && <p>{t("No components found")}</p>}
        </nav>
      </dialog>
      <div hidden={!desk}>
        <Desk />
      </div>
      {gallery && (
        <Suspense fallback={<p>{t("Loading…")}</p>}>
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
                {t("Playground")}
              </a>
            ) : (
              <div className="eyebrow">
                <i />
                {t("Component library")}
              </div>
            )}
            <h1 className={(page?.length ?? 0) > 10 ? "long-title" : undefined}>
              {page ?? t("Playground")}
              {ru && page && <small className="translation">{t(page)}</small>}
            </h1>
            <div className="controls">
              <Waves size={17} />
              {t("Motion")}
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
                    {t(speed)}
                  </button>
                ))}
              </div>
            </div>
          </section>
          <div className="between toolbar">
            <h2>
              {page ? t("Component") : t("Components")}
              {!page && <small>{names.length}</small>}
            </h2>
            <Switch
              className="setting"
              checked={compact}
              onCheckedChange={density}
            >
              {t("Compact")}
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
createRoot(document.getElementById("root")!).render(<Playground />);
