import { useState } from "react";
import {
  Calendar,
  TimePicker,
  Card,
  Checkbox,
  EmptyState,
  Stack,
  Input,
  Button,
  Text,
  Badge,
  Flex,
} from "@vyksa/ui";
// Use local calendar fields so midnight in UTC cannot select the adjacent day.
const now = new Date();
const today = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0"),
].join("-");
export default function Agenda() {
  const [day, pick] = useState(today),
    [time, at] = useState<string | null>("14:30");
  const [events, set] = useState(
    ["Morning run", "Studio check-in", "Dinner with Milo"].map((title, i) => ({
      title,
      day,
      time: ["07:30", "10:00", "18:30"][i],
      done: i === 0,
    })),
  );
  const list = events
    .filter((e) => e.day === day)
    .sort((a, b) => a.time.localeCompare(b.time));
  return (
    <div className="split-app">
      <Stack>
        <Card>
          <Calendar
            label="Schedule"
            value={day}
            onValueChange={(v) => v && pick(v)}
          />
        </Card>
        <Button variant="secondary" onClick={() => pick(today)}>
          Today
        </Button>
      </Stack>
      <Card>
        <Stack>
          <Flex alignItems="center" justifyContent="space-between">
            <Text variant="heading">
              {new Date(day + "T12:00").toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </Text>
            <Badge>{list.length} events</Badge>
          </Flex>
          {list.map((e, i) => (
            <div className="event" key={i}>
              <time>{e.time}</time>
              <Checkbox
                checked={e.done}
                onCheckedChange={(done) =>
                  set(events.map((x) => (x === e ? { ...e, done } : x)))
                }
              >
                <span className={e.done ? "task done" : "task"}>{e.title}</span>
              </Checkbox>
            </div>
          ))}
          {!list.length && <EmptyState title="A clear day" />}
          <form
            className="event-form"
            onSubmit={(e) => {
              e.preventDefault();
              const title = String(
                new FormData(e.currentTarget).get("title"),
              ).trim();
              if (title && time) {
                set([...events, { day, time, title, done: false }]);
                (
                  e.currentTarget.elements.namedItem(
                    "title",
                  ) as HTMLInputElement
                ).value = "";
              }
            }}
          >
            <TimePicker label="Start time" value={time} onValueChange={at} />
            <Input
              aria-label="Event name"
              name="title"
              placeholder="Event name"
              required
            />
            <Button type="submit" disabled={!time}>
              Add event
            </Button>
          </form>
        </Stack>
      </Card>
    </div>
  );
}
