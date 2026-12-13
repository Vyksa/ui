import { useText } from "../language";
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
  const t = useText();
  const [day, pick] = useState(today),
    [time, at] = useState<string | null>("14:30");
  const samples = [
    t("Morning run"),
    t("Studio check-in"),
    t("Dinner with Milo"),
  ];
  const [events, set] = useState(
    samples.map((title, i) => ({
      title,
      sample: i,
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
            label={t("Schedule")}
            value={day}
            onValueChange={(v) => v && pick(v)}
          />
        </Card>
        <Button variant="secondary" onClick={() => pick(today)}>
          {t("Today")}
        </Button>
      </Stack>
      <Card>
        <Stack>
          <Flex alignItems="center" justifyContent="space-between">
            <Text variant="heading">
              {new Date(day + "T12:00").toLocaleDateString(t("en-US"), {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </Text>
            <Badge>
              {t("Events: ")}
              {list.length}
            </Badge>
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
                <span className={e.done ? "task done" : "task"}>
                  {samples[e.sample] ?? e.title}
                </span>
              </Checkbox>
            </div>
          ))}
          {!list.length && <EmptyState title={t("A clear day")} />}
          <form
            className="event-form"
            onSubmit={(e) => {
              e.preventDefault();
              const title = String(
                new FormData(e.currentTarget).get("title"),
              ).trim();
              if (title && time) {
                set([...events, { day, time, title, sample: -1, done: false }]);
                (
                  e.currentTarget.elements.namedItem(
                    "title",
                  ) as HTMLInputElement
                ).value = "";
              }
            }}
          >
            <TimePicker
              label={t("Start time")}
              value={time}
              onValueChange={at}
            />
            <Input
              aria-label={t("Event name")}
              name="title"
              placeholder={t("Event name")}
              required
            />
            <Button type="submit" disabled={!time}>
              {t("Add event")}
            </Button>
          </form>
        </Stack>
      </Card>
    </div>
  );
}
