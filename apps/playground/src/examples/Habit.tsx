import { useState } from "react";
import {
  Card,
  Progress,
  Stack,
  Flex,
  Button,
  Toggle,
  Input,
  Text,
} from "@vyksa/ui";
import { Check } from "lucide-react";
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export default function Habit() {
  const [habits, set] = useState(
    ["Walk outside", "Read 20 pages", "Stretch", "Practice piano"].map(
      (title, i) => ({ title, done: days.map((_, j) => j < 4 && i !== j) }),
    ),
  );
  const total = habits.reduce((n, h) => n + h.done.filter(Boolean).length, 0);
  return (
    <Card>
      <Stack gap={26}>
        <Flex justifyContent="space-between" alignItems="center">
          <Text variant="heading">Weekly rituals</Text>
          <Text variant="number">
            {total} / {habits.length * 7}
          </Text>
        </Flex>
        <Progress label="Week" value={total} max={habits.length * 7} />
        <div className="habits">
          {habits.map((h, i) => (
            <div className="habit" key={i}>
              <strong>{h.title}</strong>
              {days.map((day, j) => (
                <div key={day}>
                  <small>{day}</small>
                  <Toggle
                    aria-label={h.title + " " + day}
                    pressed={h.done[j]}
                    onPressedChange={(on) =>
                      set(
                        habits.map((item) =>
                          item !== h
                            ? item
                            : {
                                ...item,
                                done: item.done.map((v, k) =>
                                  k === j ? on : v,
                                ),
                              },
                        ),
                      )
                    }
                  >
                    {h.done[j] ? <Check /> : "·"}
                  </Toggle>
                </div>
              ))}
            </div>
          ))}
        </div>
        <form
          className="line-form"
          onSubmit={(e) => {
            e.preventDefault();
            const title = String(
              new FormData(e.currentTarget).get("title"),
            ).trim();
            if (title) set([...habits, { title, done: days.map(() => false) }]);
            e.currentTarget.reset();
          }}
        >
          <Input
            required
            name="title"
            placeholder="New ritual"
            aria-label="New ritual"
          />
          <Button type="submit">Add</Button>
        </form>
      </Stack>
    </Card>
  );
}
