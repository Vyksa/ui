import { useText } from "./language";
import { useState } from "react";
import { Card, SegmentedControl, Select, Slider, Switch } from "@vyksa/ui";
import { Usage } from "./ControlPreview";

type Adjustment = "Slider" | "SegmentedControl" | "Select";
const periods = ["Day", "Week", "Month", "Year"];
const reminders = [
  "At start",
  "5 minutes before",
  "15 minutes before",
  "30 minutes before",
  "1 hour before",
  "1 day before",
];
const options = (labels: string[]) =>
  labels.map((label) => ({ label, value: label }));

export function AdjustmentPreview({
  name,
  inline = false,
}: {
  name: Adjustment;
  inline?: boolean;
}) {
  const t = useText();
  const [disabled, disable] = useState(false);
  const [marks, mark] = useState(true);
  const [step, setStep] = useState(5);
  const [four, expand] = useState(false);
  const [empty, clear] = useState(false);
  const [locked, lock] = useState(false);
  const isSelect = name === "Select";
  const labels = isSelect ? reminders : periods.slice(0, four ? 4 : 3);
  const items = labels.map((value, i) => ({
    value,
    label: t(value),
    ...(locked && i === 0 ? { disabled: true } : {}),
  }));
  const disabledAttr = disabled ? " disabled" : "";
  const initial = isSelect ? (empty ? undefined : reminders[2]) : periods[1];
  const code =
    name === "Slider"
      ? '<Slider label="' +
        t("Focus duration") +
        '" unit="' +
        t(" min") +
        '"\n  min={0} max={60} step={' +
        step +
        "} defaultValue={30}\n  marks={" +
        marks +
        "}" +
        disabledAttr +
        " />"
      : "<" +
        name +
        ' label="' +
        (isSelect ? t("Reminder") : t("Calendar view")) +
        '"' +
        (initial ? ' defaultValue="' + initial + '"' : "") +
        disabledAttr +
        "\n  items={[\n" +
        items
          .map(
            (item) =>
              '    { label: "' +
              item.label +
              '", value: "' +
              item.value +
              '"' +
              ("disabled" in item ? ", disabled: true" : "") +
              " },",
          )
          .join("\n") +
        "\n  ]} />";
  const preview = (
    <div className="adjustment">
      {name === "Slider" ? (
        <Slider
          key={step}
          label={t("Focus duration")}
          unit={t(" min")}
          min={0}
          max={60}
          step={step}
          defaultValue={30}
          marks={marks}
          disabled={disabled}
        />
      ) : isSelect ? (
        <Select
          key={String(empty)}
          label={t("Reminder")}
          items={items}
          defaultValue={initial}
          disabled={disabled}
        />
      ) : (
        <SegmentedControl
          key={String(four) + String(locked)}
          label={t("Calendar view")}
          items={items}
          defaultValue={initial}
          disabled={disabled}
        />
      )}
    </div>
  );
  if (inline) return preview;
  return (
    <>
      <Card className="workbench">
        <div className="stage">{preview}</div>
        <div className="adjustments">
          {name === "Slider" ? (
            <>
              <div className="choice-set">
                <span>{t("Step")}</span>
                <SegmentedControl
                  label={t("Step")}
                  items={options(["1", "5", "10"])}
                  value={String(step)}
                  onValueChange={(v) => setStep(Number(v))}
                />
              </div>
              <Switch
                className="setting"
                checked={marks}
                onCheckedChange={mark}
              >
                {t("Scale marks")}
              </Switch>
            </>
          ) : (
            <>
              {isSelect ? (
                <Switch
                  className="setting"
                  checked={empty}
                  onCheckedChange={clear}
                >
                  {t("Start empty")}
                </Switch>
              ) : (
                <Switch
                  className="setting"
                  checked={four}
                  onCheckedChange={expand}
                >
                  {t("Include year")}
                </Switch>
              )}
              <Switch
                className="setting"
                checked={locked}
                onCheckedChange={lock}
              >
                {t("Disable first option")}
              </Switch>
            </>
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
