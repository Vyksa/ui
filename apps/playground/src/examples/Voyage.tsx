import { useText } from "../language";
import { useState } from "react";
import {
  Card,
  DateRangePicker,
  Select,
  Stack,
  Text,
  Checkbox,
  Progress,
  type DateRange,
} from "@vyksa/ui";

export default function Voyage() {
  const t = useText();
  const routes = {
    Kyoto: [t("Arashiyama"), t("Nishiki Market"), t("Philosopher’s Path")],
    Lisbon: [t("Alfama"), t("Belém"), t("Gulbenkian Museum")],
    Oslo: [t("Opera House"), t("Munch Museum"), t("Frogner Park")],
  };
  const [city, set] = useState<keyof typeof routes>("Kyoto");
  const [dates, select] = useState<DateRange | null>({
    start: "2027-04-04",
    end: "2027-04-11",
  });
  const [done, update] = useState<string[]>([]);
  // ISO civil dates parse at UTC midnight, so daylight saving never changes this count.
  const nights = dates
    ? (Date.parse(dates.end) - Date.parse(dates.start)) / 86400000
    : 0;
  const stops = routes[city];
  const cities = { Kyoto: t("Kyoto"), Lisbon: t("Lisbon"), Oslo: t("Oslo") };
  return (
    <div className="split-app">
      <Stack>
        <div className={"poster " + city}>
          <strong>{cities[city]}</strong>
          <span>{dates ? t("Nights: ") + nights : t("Choose dates")}</span>
          <div />
        </div>
        <Select
          label={t("Destination")}
          value={city}
          onValueChange={(v) => v && set(v)}
          items={(Object.keys(routes) as (keyof typeof routes)[]).map(
            (value) => ({ value, label: cities[value] }),
          )}
        />
      </Stack>
      <Card>
        <Stack gap={24}>
          <DateRangePicker
            label={t("Travel dates")}
            value={dates}
            onValueChange={select}
          />
          <Text variant="heading">{t("Places to visit")}</Text>
          <Progress
            label={t("Visited")}
            max={3}
            value={stops.filter((_, i) => done.includes(city + i)).length}
          />
          {stops.map((s, i) => (
            <Checkbox
              checked={done.includes(city + i)}
              key={s}
              onCheckedChange={(v) =>
                update(
                  v ? [...done, city + i] : done.filter((t) => t !== city + i),
                )
              }
            >
              {s}
            </Checkbox>
          ))}
        </Stack>
      </Card>
    </div>
  );
}
