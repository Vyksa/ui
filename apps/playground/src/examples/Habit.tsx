import { useText } from "../language";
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

export default function Habit() {
  const t = useText();
  const days = [
    t("Mon"),
    t("Tue"),
    t("Wed"),
    t("Thu"),
    t("Fri"),
    t("Sat"),
    t("Sun"),
  ];
  const samples = [
    t("Walk outside"),
    t("Read 20 pages"),
    t("Stretch"),
    t("Practice piano"),
  ];
  const [habits, set] = useState(
    samples.map((title, i) => ({
      title,
      done: days.map((_, j) => j < 4 && i !== j),
    })),
  );
  const total = habits.reduce((n, h) => n + h.done.filter(Boolean).length, 0);
  return (
    <Card>
      <Stack gap={26}>
        <Flex justifyContent="space-between" alignItems="center">
          <Text variant="heading">{t("Weekly rituals")}</Text>
          <Text variant="number">
            {total} / {habits.length * 7}
          </Text>
        </Flex>
        <Progress label={t("Week")} value={total} max={habits.length * 7} />
        <div className="habits">
          {habits.map((h, i) => (
            <div className="habit" key={i}>
              <strong>{samples[i] ?? h.title}</strong>
              {days.map((day, j) => (
                <div key={day}>
                  <small>{day}</small>
                  <Toggle
                    aria-label={(samples[i] ?? h.title) + " " + day}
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
            placeholder={t("New ritual")}
            aria-label={t("New ritual")}
          />
          <Button type="submit">{t("Add")}</Button>
        </form>
      </Stack>
    </Card>
  );
}
