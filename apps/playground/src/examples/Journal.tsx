import { useText } from "../language";
import { useState } from "react";
import { Button, Input, Textarea, Stack, Text, Toggle, Flex } from "@vyksa/ui";
import { Plus } from "lucide-react";
function useSampleNotes() {
  const t = useText();
  return [
    {
      title: t("Sunday notes"),
      text: t(
        "A long walk before the city woke up.\n\nThe things I want to keep doing this week…",
      ),
    },
    {
      title: t("Workshop ideas"),
      text: t(
        "1. Linen lamp shade\n2. A small oak stool\n3. Ceramic pencil tray",
      ),
    },
  ];
}
const key = "vyksa.journal";
function loadJournal(seed: ReturnType<typeof useSampleNotes>) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null)
      return { notes: seed, sample: true, writable: true, status: "sample" };
    const entries: unknown = JSON.parse(raw);
    if (
      Array.isArray(entries) &&
      entries.length &&
      entries.every(
        (n) => typeof n?.title === "string" && typeof n?.text === "string",
      )
    ) {
      return {
        sample: false,
        notes: entries as typeof seed,
        writable: true,
        status: "saved",
      };
    }
  } catch {
    // Storage may be blocked or the saved JSON may be incomplete.
  }
  // Preserve the original value for recovery instead of replacing it with sample notes.
  return {
    notes: seed,
    sample: true,
    writable: false,
    status: "blocked",
  };
}
export default function Journal() {
  const t = useText();
  const seed = useSampleNotes();
  const [state, set] = useState(() => loadJournal(seed));
  const { writable, status } = state;
  const notes = state.sample ? seed : state.notes;
  const [index, select] = useState(0);
  const note = notes[index];
  function save(next: typeof seed) {
    let message = status;
    if (writable) {
      try {
        localStorage.setItem(key, JSON.stringify(next));
        message = "saved";
      } catch {
        message = "failed";
      }
    }
    set({ sample: false, notes: next, writable, status: message });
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
          {t("New entry")}
        </Button>
        {notes.map((n, i) => (
          <Toggle
            key={i}
            variant="ghost"
            pressed={index === i}
            onPressedChange={() => select(i)}
          >
            {n.title || t("Untitled")}
          </Toggle>
        ))}
      </Stack>
      <Stack>
        <Input
          aria-label={t("Entry title")}
          maxLength={32}
          placeholder={t("Untitled")}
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
          aria-label={t("Entry")}
          placeholder={t("Start writing…")}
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
            {t("Words: ")}
            {note.text.match(/\S+/g)?.length ?? 0}
          </Text>
          <Text variant="caption">
            <span role="status">
              {status === "saved"
                ? t("Saved in this browser")
                : status === "blocked"
                  ? t("Couldn’t load notes. Edits are temporary.")
                  : status === "failed"
                    ? t("Save failed. Copy your edits before leaving.")
                    : t("Sample entries")}
            </span>
          </Text>
        </Flex>
      </Stack>
    </div>
  );
}
