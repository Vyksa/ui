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
const routes = {
  Kyoto: ["Arashiyama", "Nishiki Market", "Philosopher’s Path"],
  Lisbon: ["Alfama", "Belém", "Gulbenkian Museum"],
  Oslo: ["Opera House", "Munch Museum", "Frogner Park"],
};
export default function Voyage() {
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
  return (
    <div className="split-app">
      <Stack>
        <div className={"poster " + city}>
          <strong>{city}</strong>
          <span>{dates ? nights + " nights" : "Choose dates"}</span>
          <div />
        </div>
        <Select
          label="Destination"
          value={city}
          onValueChange={(v) => v && set(v)}
          items={(Object.keys(routes) as (keyof typeof routes)[]).map(
            (value) => ({ value, label: value }),
          )}
        />
      </Stack>
      <Card>
        <Stack gap={24}>
          <DateRangePicker
            label="Travel dates"
            value={dates}
            onValueChange={select}
          />
          <Text variant="heading">Places to visit</Text>
          <Progress
            label="Visited"
            max={3}
            value={stops.filter((s) => done.includes(s)).length}
          />
          {stops.map((s) => (
            <Checkbox
              checked={done.includes(s)}
              key={s}
              onCheckedChange={(v) =>
                update(v ? [...done, s] : done.filter((t) => t !== s))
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
