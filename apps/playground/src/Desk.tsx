import { FlipClock } from "./FlipClock";
import {
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { Toast, Checkbox, Switch, Button, IconButton, Input } from "@vyksa/ui";
import { Play, Pause, RotateCcw, Plus, X } from "lucide-react";
import "./desk.css";

const clockKey = "vyksa.desk.timer";
const taskKey = "vyksa.desk.tasks";
const initial = { minutes: 25, seconds: 1500, end: 0 };
type Task = { id: string; title: string; done: boolean };
function loadTasks(): Task[] {
  return (
    JSON.parse(localStorage.getItem(taskKey) ?? "null") ??
    [
      "Review the budget",
      "Pick up coffee beans",
      "Sketch the next project",
      "Water the plants",
    ].map((title, i) => ({ title, done: i === 0, id: String(i) }))
  );
}
function List() {
  const [tasks, update] = useState(loadTasks);
  const [title, edit] = useState("");
  const [date, setDate] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setDate(new Date()), 60000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    localStorage.setItem(taskKey, JSON.stringify(tasks));
  }, [tasks]);
  const scroll = useRef<HTMLDivElement>(null);
  const positions = useRef<Map<string, number> | null>(null);
  useLayoutEffect(() => {
    const list = scroll.current!;
    const rows = Array.from(list.children) as HTMLElement[];
    const before = positions.current;
    positions.current = new Map(
      rows.map((row) => [row.dataset.id!, row.offsetTop]),
    );
    if (
      !before ||
      before.size === rows.length ||
      !list.animate ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const style = getComputedStyle(list);
    const timing = {
      duration: parseFloat(style.getPropertyValue("--vyksa-motion")),
      easing: style.getPropertyValue("--vyksa-ease").trim(),
    };
    for (const row of rows) {
      const old = before.get(row.dataset.id!);
      if (old === undefined)
        row.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "none" },
          ],
          timing,
        );
      else if (old !== row.offsetTop)
        row.animate(
          [
            { transform: "translateY(" + (old - row.offsetTop) + "px)" },
            { transform: "none" },
          ],
          timing,
        );
    }
  }, [tasks]);
  const { add } = Toast.useManager();
  function remove(task: Task) {
    const index = tasks.indexOf(task);
    update(tasks.filter((item) => item !== task));
    add({
      title: "Task removed",
      description: task.title.slice(0, 55),
      timeout: 6500,
      actionProps: {
        children: "Undo",
        onClick: () =>
          update((current) => {
            if (current.some((item) => item.id === task.id)) return current;
            const restored = [...current];
            restored.splice(index, 0, task);
            return restored;
          }),
      },
    });
  }
  const completed = tasks.filter((t) => t.done).length;
  return (
    <section className="agenda">
      <div className="stamp">
        {date.toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        })}
      </div>
      <div className="between">
        <h1>Today</h1>
        <span className="tally" aria-live="polite">
          <span className="count" key={completed}>
            {completed}
          </span>{" "}
          / {tasks.length} done
        </span>
      </div>
      <div className="entries" ref={scroll}>
        {tasks.map((t) => (
          <div className="entry" data-id={t.id} key={t.id}>
            <Checkbox
              checked={t.done}
              onCheckedChange={(done) =>
                update(
                  tasks.map((item) => (item === t ? { ...t, done } : item)),
                )
              }
            >
              <span>
                <span className={t.done ? "task done" : "task"}>{t.title}</span>
              </span>
            </Checkbox>
            <IconButton
              variant="ghost"
              size="sm"
              aria-label={"Remove " + t.title}
              onClick={() => remove(t)}
            >
              <X />
            </IconButton>
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          update([
            ...tasks,
            { title: title.trim(), id: crypto.randomUUID(), done: false },
          ]);
          edit("");
          requestAnimationFrame(() => {
            if (scroll.current)
              scroll.current.scrollTop = scroll.current.scrollHeight;
          });
        }}
      >
        <Input
          aria-label="New task"
          placeholder="Add a task"
          value={title}
          onChange={(e) => edit(e.target.value)}
        />
        <IconButton
          type="submit"
          disabled={!title.trim()}
          aria-label="Add task"
        >
          <Plus />
        </IconButton>
      </form>
    </section>
  );
}
function chime(ctx: AudioContext) {
  const note = ctx.createOscillator(),
    gain = ctx.createGain(),
    now = ctx.currentTime;
  note.frequency.value = 660;
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
  note.connect(gain).connect(ctx.destination);
  note.start();
  note.stop(now + 1.4);
}
function Timer() {
  const [clock, set] = useState<typeof initial>(
    () => JSON.parse(localStorage.getItem(clockKey) ?? "null") ?? initial,
  );
  const { minutes, seconds, end } = clock;
  const [resetCount, reset] = useState(0);
  const audio = useRef<AudioContext | null>(null);
  const [sound, toggle] = useState(false);
  const playing = !!end;
  useEffect(() => {
    localStorage.setItem(clockKey, JSON.stringify(clock));
  }, [clock]);
  useEffect(() => {
    if (!end) return;
    function tick() {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      set((prev) =>
        prev.seconds === left && left
          ? prev
          : { ...prev, seconds: left, end: left ? end : 0 },
      );
      if (!left && sound && audio.current) chime(audio.current);
    }
    tick();
    const id = setInterval(tick, 200);
    return () => clearInterval(id);
  }, [end, sound]);
  function adjust(value: number) {
    const m = Math.min(60, Math.max(1, value));
    set({ minutes: m, seconds: m * 60, end: 0 });
  }
  // Unwrap the angle while dragging across twelve o’clock so the dial has end stops.
  const drag = useRef<number | null>(null);
  function turn(e: PointerEvent<HTMLDivElement>) {
    if (playing || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const b = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - b.left - b.width / 2,
      y = e.clientY - b.top - b.height / 2;
    if (Math.hypot(x, y) < b.width * 0.22) return;
    const angle = (Math.atan2(x, -y) * 30) / Math.PI;
    const previous = drag.current;
    const next =
      previous === null
        ? angle < 0.5
          ? angle + 60
          : angle
        : angle + 60 * Math.round((previous - angle) / 60);
    drag.current = next;
    adjust(Math.round(next));
  }
  const label = playing
    ? "Pause"
    : seconds && seconds < minutes * 60
      ? "Resume"
      : "Start";
  return (
    <section className="timer" data-running={playing}>
      <div
        className="dial"
        role="slider"
        aria-label="Focus duration in minutes"
        aria-disabled={playing}
        aria-valuemin={1}
        aria-valuemax={60}
        aria-valuenow={minutes}
        tabIndex={0}
        onKeyDown={(e) => {
          if (playing) return;
          const next = (
            {
              ArrowUp: minutes + 1,
              ArrowRight: minutes + 1,
              ArrowLeft: minutes - 1,
              ArrowDown: minutes - 1,
              Home: 1,
              End: 60,
            } as Record<string, number>
          )[e.key];
          if (next !== undefined) {
            e.preventDefault();
            adjust(next);
          }
        }}
        onPointerDown={(e) => {
          if (!playing && e.isPrimary && e.button === 0) {
            drag.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.focus();
            turn(e);
          }
        }}
        onPointerMove={turn}
      >
        <svg viewBox="0 0 300 300" aria-hidden="true">
          {Array.from({ length: 120 }, (_, i) => (
            <line
              key={i}
              transform={"rotate(" + i * 3 + " 150 150)"}
              x1="150"
              x2="150"
              y1="12"
              y2={i % 10 === 0 ? 31 : i % 2 === 0 ? 24 : 19}
              strokeWidth={i % 10 === 0 ? 2.6 : 1.55}
              className={i < seconds / 30 ? "lit" : ""}
            />
          ))}
          <g style={{ transform: "rotate(" + seconds / 10 + "deg)" }}>
            <path fill="var(--orange)" d="M144 36h12l-6-10z" />
          </g>
        </svg>
        <div className="readout">
          <span className="stamp" key={playing ? "run" : label}>
            {playing
              ? "Focusing"
              : !seconds
                ? "Complete"
                : seconds === minutes * 60
                  ? "Focus"
                  : "Paused"}
          </span>
          <FlipClock seconds={seconds} />
          <div aria-hidden="true" className="grip" />
        </div>
      </div>
      <div className="transport">
        <Button
          onClick={() =>
            set({
              ...clock,
              end: playing ? 0 : Date.now() + (seconds || minutes * 60) * 1000,
              seconds: seconds || minutes * 60,
            })
          }
        >
          <span className="transport-label" key={label}>
            {playing ? (
              <Pause fill="currentColor" />
            ) : (
              <Play fill="currentColor" />
            )}
            {label}
          </span>
        </Button>
        <IconButton
          aria-label="Reset timer"
          onClick={() => {
            adjust(minutes);
            reset((n) => n + 1);
          }}
        >
          <RotateCcw
            key={resetCount}
            className={resetCount ? "rewind" : undefined}
          />
        </IconButton>
      </div>
      <Switch
        checked={sound}
        onCheckedChange={(v) => {
          if (v) {
            audio.current ??= new AudioContext();
            void audio.current.resume();
          }
          toggle(v);
        }}
      >
        End chime
      </Switch>
    </section>
  );
}
export function Desk() {
  return (
    <main className="desk">
      <div className="instrument">
        <Timer />
        <Toast.Provider label="Desk notifications">
          <List />
        </Toast.Provider>
      </div>
    </main>
  );
}
