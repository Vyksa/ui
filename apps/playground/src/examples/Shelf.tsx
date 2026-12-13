import { useText } from "../language";
import { useState } from "react";
import {
  Input,
  Grid,
  Stack,
  Button,
  SegmentedControl,
  EmptyState,
} from "@vyksa/ui";

export default function Shelf() {
  const t = useText();
  const books = [
    [t("The Waves"), t("Virginia Woolf"), "#235967"],
    [t("Siddhartha"), t("Hermann Hesse"), "#b64925"],
    [t("Walden"), t("Henry D. Thoreau"), "#425038"],
    [t("The Trial"), t("Franz Kafka"), "#4f375a"],
    [t("Persuasion"), t("Jane Austen"), "#82642f"],
    [t("The Odyssey"), t("Homer"), "#374969"],
  ];
  const [saved, mark] = useState([1, 4]),
    [filter, set] = useState("All"),
    [query, search] = useState("");
  const shown = books.filter(
    (b) =>
      (filter === "All" || saved.includes(books.indexOf(b))) &&
      b.join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Stack gap={28}>
      <Grid columns="repeat(auto-fit,minmax(min(240px,100%),1fr))">
        <Input
          type="search"
          aria-label={t("Find a book")}
          placeholder={t("Title or author")}
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <SegmentedControl
          label={t("Collection")}
          value={filter}
          onValueChange={set}
          items={["All", "Read"].map((value) => ({
            value,
            label: value === "All" ? t("All") : t("Read"),
          }))}
        />
      </Grid>
      <Grid columns="repeat(auto-fit,minmax(min(140px,100%),1fr))" gap={22}>
        {shown.map((b) => {
          const i = books.indexOf(b),
            done = saved.includes(i);
          return (
            <Stack key={i}>
              <div className="book" style={{ backgroundColor: b[2] }}>
                <small>
                  {t("NO. 0")}
                  {i + 1}
                </small>
                <strong>{b[0]}</strong>
                <i style={{ transform: "rotate(" + i * 31 + "deg)" }} />
                <span>{b[1]}</span>
              </div>
              <Button
                size="sm"
                variant="secondary"
                aria-pressed={done}
                onClick={() =>
                  mark(done ? saved.filter((n) => n !== i) : [...saved, i])
                }
              >
                {done ? t("Finished") : t("Mark read")}
              </Button>
            </Stack>
          );
        })}
      </Grid>
      {!shown.length && <EmptyState title={t("No books found")} />}
    </Stack>
  );
}
