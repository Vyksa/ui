import { useText } from "../language";
import { useState } from "react";
import {
  Card,
  Grid,
  Badge,
  IconButton,
  Flex,
  Stack,
  Text,
  Avatar,
  Input,
  Progress,
} from "@vyksa/ui";
import { ArrowRight, ArrowLeft, Plus } from "lucide-react";
export default function Studio() {
  const t = useText();
  const samples = [
    t("Sketch lamp profiles"),
    t("Source oak veneer"),
    t("Build 1:5 model"),
    t("Check dimensions"),
    t("Prepare workshop"),
    t("Approve palette"),
  ];
  const [cards, set] = useState(
    samples.map((name, i) => ({ name, id: i, lane: i % 3 })),
  );
  return (
    <Stack>
      <Flex alignItems="center">
        <Text variant="heading">{t("Spring collection")}</Text>
        <Badge>
          {cards.filter((c) => c.lane === 2).length} / {cards.length}
        </Badge>
      </Flex>
      <Progress
        label={t("Finished")}
        max={cards.length}
        value={cards.filter((c) => c.lane === 2).length}
      />
      <Grid gap={18} columns="repeat(auto-fit,minmax(min(250px,100%),1fr))">
        {[t("Queue"), t("In progress"), t("Done")].map((label, i) => (
          <div key={label} className="lane">
            <Stack>
              <strong>{label}</strong>
              {cards
                .filter((c) => c.lane === i)
                .map((c) => (
                  <Card key={c.id}>
                    <Stack gap={14}>
                      <Text variant="caption">
                        ST–{String(c.id + 1).padStart(2, "0")}
                      </Text>
                      <strong>{samples[c.id] ?? c.name}</strong>
                      <Flex alignItems="center" gap={6}>
                        <Avatar
                          size={28}
                          name={
                            [t("Jun Li"), t("Ana Costa"), t("Mika Ito")][
                              c.id % 3
                            ]
                          }
                        />
                        <div style={{ flex: 1 }} />
                        {[-1, 1].map((n) => (
                          <IconButton
                            key={n}
                            size="sm"
                            aria-label={
                              (n > 0 ? t("Advance ") : t("Return ")) +
                              (samples[c.id] ?? c.name)
                            }
                            disabled={i + n < 0 || i + n > 2}
                            onClick={() =>
                              set(
                                cards.map((x) =>
                                  x === c ? { ...x, lane: i + n } : x,
                                ),
                              )
                            }
                          >
                            {n === 1 ? <ArrowRight /> : <ArrowLeft />}
                          </IconButton>
                        ))}
                      </Flex>
                    </Stack>
                  </Card>
                ))}
              <form
                className="line-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  const name = String(
                    new FormData(e.currentTarget).get("item"),
                  ).trim();
                  if (name)
                    set([...cards, { id: cards.length, name, lane: i }]);
                  e.currentTarget.reset();
                }}
              >
                <Input
                  placeholder={t("New task")}
                  aria-label={t("Task in ") + label}
                  name="item"
                  required
                />
                <IconButton aria-label={t("Add to ") + label} type="submit">
                  <Plus />
                </IconButton>
              </form>
            </Stack>
          </div>
        ))}
      </Grid>
    </Stack>
  );
}
