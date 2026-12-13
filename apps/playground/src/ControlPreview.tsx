import { exampleSource, useText, useRussian } from "./language";
import { useState, type CSSProperties } from "react";
import { Star, Check, Copy, Plus } from "lucide-react";
import { Button, IconButton, Input, Textarea, Card, Switch } from "@vyksa/ui";

const variants = ["primary", "secondary", "ghost", "danger"] as const;
const sizes = ["sm", "md", "lg"] as const;
type Control = "Button" | "IconButton" | "Input" | "Textarea";

function Choices<T extends string>({
  label,
  items,
  value,
  change,
}: {
  label: string;
  items: readonly T[];
  value: T;
  change: (value: T) => void;
}) {
  return (
    <div className="choice-set">
      <span>{label}</span>
      <div
        role="group"
        aria-label={label}
        className="segment"
        style={
          {
            "--index": items.indexOf(value),
            "--count": items.length,
          } as CSSProperties
        }
      >
        {items.map((item) => (
          <button
            key={item}
            aria-pressed={item === value}
            onClick={() => change(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Usage({ code: source }: { code: string }) {
  const code = exampleSource(source, useRussian());
  const t = useText();
  const [status, set] = useState("Copy");
  return (
    <Card className="usage">
      <div className="between">
        <strong>{t("Usage")}</strong>
        <Button
          className="copy"
          size="sm"
          variant="secondary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              set("Copied");
            } catch {
              set("Failed");
            }
          }}
        >
          {status === "Copied" ? <Check /> : <Copy />}
          {t(status)}
        </Button>
      </div>
      <pre role="group" tabIndex={0} aria-label={t("Example code")}>
        {code}
      </pre>
    </Card>
  );
}

export function ControlPreview({ name }: { name: Control }) {
  const t = useText();
  const [variant, setVariant] = useState<(typeof variants)[number]>(
    name === "IconButton" ? "secondary" : "primary",
  );
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [disabled, disable] = useState(false);
  const [invalid, flag] = useState(false);
  const [pressed, press] = useState(false);
  const isAction = name === "Button" || name === "IconButton";
  const action = {
    variant,
    size,
    disabled,
    "aria-pressed": pressed,
    onClick: () => press(!pressed),
  };
  const label = name === "Input" ? t("Task name") : t("Notes");
  const placeholder =
    name === "Input" ? t("Add a task") : t("Add a description…");
  const field = {
    disabled,
    placeholder,
    "aria-invalid": invalid,
    "aria-describedby": invalid ? "feedback" : undefined,
  };
  const attrs =
    'variant="' +
    variant +
    '" size="' +
    size +
    '"' +
    (disabled ? " disabled" : "");
  const fieldAttrs =
    'placeholder="' +
    placeholder +
    '"' +
    (invalid ? ' aria-invalid="true" aria-describedby="feedback"' : "") +
    (disabled ? " disabled" : "");
  const code = isAction
    ? [
        "const [pressed, setPressed] = useState(false)",
        "",
        "<" + name + " " + attrs,
        '  aria-label="' +
          (name === "Button" ? t("Add task") : t("Favorite")) +
          '"',
        "  aria-pressed={pressed} onClick={() => setPressed(!pressed)}>",
        name === "Button" ? "  {pressed ? <Check /> : <Plus />}" : "  <Star />",
        ...(name === "Button"
          ? [
              '  <span style={{ display: "grid" }}>',
              '    <span style={{ gridArea: "1/1", opacity: pressed ? 0 : 1 }}>' +
                t("Add task") +
                "</span>",
              '    <span style={{ gridArea: "1/1", opacity: pressed ? 1 : 0 }}>' +
                t("Added") +
                "</span>",
              "  </span>",
            ]
          : []),
        "</" + name + ">",
      ].join("\n")
    : [
        "<label>" + label,
        "  <" +
          name +
          " " +
          fieldAttrs +
          (name === "Textarea" ? " rows={3}" : "") +
          " />",
        invalid
          ? '  <span id="feedback">' + t("This field is required.") + "</span>"
          : "",
        "</label>",
      ]
        .filter(Boolean)
        .join("\n");
  return (
    <>
      <Card className="workbench">
        <div className="stage">
          {name === "Button" ? (
            <Button {...action} aria-label={t("Add task")}>
              <span className="swap" aria-hidden="true">
                <span>
                  <Plus />
                  {t("Add task")}
                </span>
                <span>
                  <Check />
                  {t("Added")}
                </span>
              </span>
            </Button>
          ) : name === "IconButton" ? (
            <IconButton {...action} aria-label={t("Favorite")}>
              <Star />
            </IconButton>
          ) : (
            <label>
              {label}
              {name === "Input" ? (
                <Input {...field} />
              ) : (
                <Textarea {...field} rows={3} />
              )}
              <span id="feedback" aria-live="polite">
                {invalid ? t("This field is required.") : ""}
              </span>
            </label>
          )}
        </div>
        <div className="adjustments">
          {isAction ? (
            <>
              <Choices
                label={t("Variant")}
                items={variants}
                value={variant}
                change={setVariant}
              />
              <Choices
                label={t("Size")}
                items={sizes}
                value={size}
                change={setSize}
              />
            </>
          ) : (
            <Switch
              className="setting"
              checked={invalid}
              onCheckedChange={flag}
            >
              {t("Invalid")}
            </Switch>
          )}
          <Switch
            className="setting"
            checked={disabled}
            onCheckedChange={disable}
          >
            {t("Disabled")}
          </Switch>
        </div>
      </Card>
      <Usage key={code} code={code} />
    </>
  );
}
