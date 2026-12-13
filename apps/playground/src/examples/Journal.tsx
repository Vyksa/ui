import { useState } from "react";
import { Button, Input, Textarea, Stack, Text, Toggle, Flex } from "@vyksa/ui";
import { Plus } from "lucide-react";
const seed = [
  {
    title: "Sunday notes",
    text: "A long walk before the city woke up.\n\nThe things I want to keep doing this week…",
  },
  {
    title: "Workshop ideas",
    text: "1. Linen lamp shade\n2. A small oak stool\n3. Ceramic pencil tray",
  },
];
const key = "vyksa.journal";
function loadJournal() {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null)
      return { notes: seed, writable: true, status: "Sample entries" };
    const entries: unknown = JSON.parse(raw);
    if (
      Array.isArray(entries) &&
      entries.length &&
      entries.every(
        (n) => typeof n?.title === "string" && typeof n?.text === "string",
      )
    ) {
      return {
        notes: entries as typeof seed,
        writable: true,
        status: "Saved in this browser",
      };
    }
  } catch {
    // Storage may be blocked or the saved JSON may be incomplete.
  }
  // Preserve the original value for recovery instead of replacing it with sample notes.
  return {
    notes: seed,
    writable: false,
    status: "Couldn’t load notes. Edits are temporary.",
  };
}
export default function Journal() {
  const [{ notes, writable, status }, set] = useState(loadJournal);
  const [index, select] = useState(0);
  const note = notes[index];
  function save(next: typeof seed) {
    let message = status;
    if (writable) {
      try {
        localStorage.setItem(key, JSON.stringify(next));
        message = "Saved in this browser";
      } catch {
        message = "Save failed. Copy your edits before leaving.";
      }
    }
    set({ notes: next, writable, status: message });
  }
  return (
    <div className="journal">
      <Stack gap={8}>
        <Button
          onClick={() => {
            select(notes.length);
            save([...notes, { title: "", text: "" }]);
          }}
        >
          <Plus />
          New entry
        </Button>
        {notes.map((n, i) => (
          <Toggle
            key={i}
            variant="ghost"
            pressed={index === i}
            onPressedChange={() => select(i)}
          >
            {n.title || "Untitled"}
          </Toggle>
        ))}
      </Stack>
      <Stack>
        <Input
          aria-label="Entry title"
          maxLength={32}
          placeholder="Untitled"
          value={note.title}
          onChange={(e) =>
            save(
              notes.map((n) =>
                n === note ? { ...n, title: e.target.value } : n,
              ),
            )
          }
        />
        <Textarea
          rows={10}
          aria-label="Entry"
          placeholder="Start writing…"
          value={note.text}
          onChange={(e) =>
            save(
              notes.map((n) =>
                n === note ? { ...n, text: e.target.value } : n,
              ),
            )
          }
        />
        <Flex justifyContent="space-between">
          <Text variant="caption">
            {note.text.match(/\S+/g)?.length ?? 0} words
          </Text>
          <Text variant="caption">
            <span role="status">{status}</span>
          </Text>
        </Flex>
      </Stack>
    </div>
  );
}
