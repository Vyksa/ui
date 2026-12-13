import { useState } from "react";
import {
  Input,
  Grid,
  Stack,
  Button,
  SegmentedControl,
  EmptyState,
} from "@vyksa/ui";
const books = [
  ["The Waves", "Virginia Woolf", "#235967"],
  ["Siddhartha", "Hermann Hesse", "#b64925"],
  ["Walden", "Henry D. Thoreau", "#425038"],
  ["The Trial", "Franz Kafka", "#4f375a"],
  ["Persuasion", "Jane Austen", "#82642f"],
  ["The Odyssey", "Homer", "#374969"],
];
export default function Shelf() {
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
          aria-label="Find a book"
          placeholder="Title or author"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <SegmentedControl
          label="Collection"
          value={filter}
          onValueChange={set}
          items={["All", "Read"].map((value) => ({ value, label: value }))}
        />
      </Grid>
      <Grid columns="repeat(auto-fit,minmax(min(140px,100%),1fr))" gap={22}>
        {shown.map((b) => {
          const i = books.indexOf(b),
            done = saved.includes(i);
          return (
            <Stack key={i}>
              <div className="book" style={{ backgroundColor: b[2] }}>
                <small>NO. 0{i + 1}</small>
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
                {done ? "Finished" : "Mark read"}
              </Button>
            </Stack>
          );
        })}
      </Grid>
      {!shown.length && <EmptyState title="No books found" />}
    </Stack>
  );
}
