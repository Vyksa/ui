import { useText } from "../language";
import { useEffect, useRef, useState } from "react";
import { Button, Slider, Toggle, Stack, Flex } from "@vyksa/ui";
import { Play, Square } from "lucide-react";

const pattern = [
  [0, 4],
  [2, 6],
  [1, 3, 5, 7],
  [0, 3, 4, 7],
];
export default function Pulse() {
  const t = useText();
  const tracks = [t("Kick"), t("Rim"), t("Hat"), t("Bass")];
  const [notes, set] = useState(pattern),
    [bpm, tempo] = useState(104),
    [run, start] = useState(false),
    [step, move] = useState(-1);
  const ctx = useRef<AudioContext | null>(null);
  const current = useRef(0),
    score = useRef(notes);
  useEffect(() => {
    score.current = notes;
  }, [notes]);
  useEffect(
    () => () => {
      void ctx.current?.close();
    },
    [],
  );
  useEffect(() => {
    if (!run) return;
    const audio = ctx.current!;
    // Schedule against the audio clock to keep playback even across rendering frames.
    let next = audio.currentTime;
    const ids: number[] = [];
    function schedule() {
      if (next < audio.currentTime - 0.1) next = audio.currentTime;
      while (next < audio.currentTime + 0.09) {
        const i = current.current;
        const id = window.setTimeout(
          () => {
            move(i);
            ids.splice(ids.indexOf(id), 1);
          },
          Math.max(0, (next - audio.currentTime) * 1000),
        );
        ids.push(id);
        score.current.forEach((row, n) => {
          if (!row.includes(i)) return;
          const osc = audio.createOscillator(),
            gain = audio.createGain();
          osc.type = n === 2 ? "square" : "sine";
          osc.frequency.setValueAtTime([130, 420, 2450, 82][n], next);
          if (n === 0)
            osc.frequency.exponentialRampToValueAtTime(42, next + 0.12);
          gain.gain.setValueAtTime([0.14, 0.046, 0.008, 0.085][n], next);
          gain.gain.exponentialRampToValueAtTime(
            0.0001,
            next + [0.22, 0.1, 0.036, 0.24][n],
          );
          osc.connect(gain).connect(audio.destination);
          osc.start(next);
          osc.stop(next + 0.26);
        });
        next += 30 / bpm;
        current.current = (i + 1) % 8;
      }
    }
    schedule();
    const timer = setInterval(schedule, 35);
    return () => {
      clearInterval(timer);
      ids.forEach(clearTimeout);
    };
  }, [run, bpm]);
  return (
    <section className="synth">
      <Stack gap={24}>
        <Flex justifyContent="space-between" alignItems="center">
          <b>{t("PULSE / 08")}</b>
          <Button
            onClick={() => {
              ctx.current ??= new AudioContext();
              void ctx.current.resume();
              if (run) {
                move(-1);
                current.current = 0;
              }
              start(!run);
            }}
          >
            {run ? (
              <>
                <Square />
                {t("Stop")}
              </>
            ) : (
              <>
                <Play />
                {t("Play")}
              </>
            )}
          </Button>
        </Flex>
        <div className="pads">
          <span />
          {Array.from({ length: 8 }, (_, i) => (
            <small key={i} data-hot={i === step}>
              {i + 1}
            </small>
          ))}
          {tracks.map((label, j) => (
            <div key={label} style={{ display: "contents" }}>
              <small>{label}</small>
              {Array.from({ length: 8 }, (_, i) => (
                <Toggle
                  key={i}
                  aria-label={label + t(" beat ") + (i + 1)}
                  data-hot={i === step}
                  pressed={notes[j].includes(i)}
                  onPressedChange={(on) =>
                    set(
                      notes.map((row, k) =>
                        j !== k
                          ? row
                          : on
                            ? [...row, i]
                            : row.filter((n) => n !== i),
                      ),
                    )
                  }
                />
              ))}
            </div>
          ))}
        </div>
        <Slider
          label={t("Tempo")}
          min={60}
          max={180}
          value={bpm}
          unit={t(" BPM")}
          onValueChange={tempo}
        />
        <Flex>
          <Button variant="secondary" onClick={() => set(pattern)}>
            {t("Restore groove")}
          </Button>
          <Button variant="ghost" onClick={() => set(tracks.map(() => []))}>
            {t("Clear")}
          </Button>
        </Flex>
      </Stack>
    </section>
  );
}
