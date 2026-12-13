import { useState } from "react";
import { Card, ColorPicker, Slider, Stack, Button, Flex } from "@vyksa/ui";
export default function Pigment() {
  const [color, set] = useState("#c34f26"),
    [amount, adjust] = useState(80),
    [message, show] = useState("Copy CSS");
  const swatches = Array.from({ length: 9 }, (_, i) => {
    const ratio = (Math.abs(i - 4) * amount) / 400;
    const rgb = color
      .slice(1)
      .match(/../g)!
      .map((pair) =>
        Math.round(
          parseInt(pair, 16) * (1 - ratio) + (i < 4 ? 255 : 0) * ratio,
        ),
      );
    return "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
  });
  return (
    <Stack gap={24}>
      <div className="swatches">
        {swatches.map((s, i) => (
          <div key={i} style={{ background: s }}>
            <code>{s}</code>
          </div>
        ))}
      </div>
      <Card>
        <Stack>
          <ColorPicker
            label="Base pigment"
            value={color}
            onValueChange={(v) => {
              set(v);
              show("Copy CSS");
            }}
          />
          <Slider
            label="Mix strength"
            unit="%"
            min={10}
            max={100}
            value={amount}
            onValueChange={(v) => {
              adjust(v);
              show("Copy CSS");
            }}
          />
          <Flex justifyContent="space-between">
            <Button
              variant="secondary"
              onClick={() => {
                set(
                  "#" +
                    Math.floor(Math.random() * 16777216)
                      .toString(16)
                      .padStart(6, "0"),
                );
                show("Copy CSS");
              }}
            >
              Shuffle
            </Button>
            <Button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    ":root {\n" +
                      swatches
                        .map(
                          (c, i) =>
                            "  --paint-" + (i + 1) * 100 + ": " + c + ";",
                        )
                        .join("\n") +
                      "\n}",
                  );
                  show("Copied");
                } catch {
                  show("Copy failed");
                }
              }}
            >
              {message}
            </Button>
          </Flex>
        </Stack>
      </Card>
    </Stack>
  );
}
