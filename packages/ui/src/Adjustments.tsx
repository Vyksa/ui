import { useI18n } from "./I18n.js";
import { useState, type CSSProperties } from "react";
import { Slider as Range } from "@base-ui/react/slider";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Radio } from "@base-ui/react/radio";
import { Select as Menu } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import css from "./Adjustments.module.css";

/** Single numeric value. Unit affects presentation only and step determines valid stops. */
export type SliderProps = Pick<
  Range.Root.Props<number>,
  | "name"
  | "min"
  | "max"
  | "step"
  | "value"
  | "defaultValue"
  | "disabled"
  | "onValueChange"
  | "onValueCommitted"
> & {
  label: string;
  unit?: string;
  marks?: boolean;
  className?: string;
};
/**
 * Horizontal numeric control with optional engraved scale. Use onValueCommitted for costly updates.
 *
 * @example
 * ```tsx
 * <Slider label="Volume" defaultValue={40} unit="%" />
 * ```
 */
export function Slider({
  label,
  unit = "",
  marks = true,
  className,
  ...props
}: SliderProps) {
  const { locale } = useI18n();
  const { min = 0, max = 100, step = 1 } = props;
  const steps = (max - min) / step;
  // Keep marks aligned to valid values even for fractional or very fine steps.
  const stride = Math.max(1, Math.ceil(steps / 60));
  const count =
    Number.isFinite(steps) && steps > 0
      ? Math.floor(steps / stride + 1e-8) + 1
      : 0;
  return (
    <Range.Root<number>
      locale={locale}
      {...props}
      className={[css.base, className].join(" ")}
    >
      <div className={css.caption}>
        <Range.Label>{label}</Range.Label>
        <Range.Value className={css.output}>
          {([formatted]) => formatted + unit}
        </Range.Value>
      </div>
      <Range.Control className={css.control}>
        {marks && (
          <span aria-hidden className={css.marks}>
            {Array.from({ length: count }, (_, i) => (
              <i
                key={i}
                style={{
                  insetInlineStart:
                    Math.min(100, ((i * stride) / steps) * 100) + "%",
                }}
              />
            ))}
          </span>
        )}
        <Range.Track className={css.track}>
          <Range.Indicator className={css.fill} />
        </Range.Track>
        <Range.Thumb className={css.knob} getAriaValueText={(v) => v + unit} />
      </Range.Control>
    </Range.Root>
  );
}
/** A stable string value and display label shared by selection controls. */
export type Choice<T extends string = string> = {
  label: string;
  value: T;
  disabled?: boolean;
};
type ChoiceProps<T extends string> = {
  label: string;
  items: readonly Choice<T>[];
  name?: string;
  disabled?: boolean;
  className?: string;
};
/** Single selection with equal-width segments. Use short labels. */
export type SegmentedControlProps<T extends string = string> =
  ChoiceProps<T> & {
    value?: T;
    defaultValue?: T;
    onValueChange?: (value: T) => void;
  };
/**
 * Radio group with a sliding indicator. Defaults to the first enabled option.
 *
 * @example
 * ```tsx
 * (
 *     <SegmentedControl
 *       label="View"
 *       items={[
 *         { value: "day", label: "Day" },
 *         { value: "week", label: "Week" },
 *       ]}
 *     />
 *   )
 * ```
 */
export function SegmentedControl<T extends string>({
  label,
  items,
  name,
  disabled,
  value,
  defaultValue,
  onValueChange,
  className,
}: SegmentedControlProps<T>) {
  const [local, set] = useState(defaultValue);
  // An option may disappear when a filter changes. Fall back only in uncontrolled mode.
  const current =
    value ??
    (items.some((item) => item.value === local && !item.disabled)
      ? local
      : items.find((item) => !item.disabled)?.value);
  const index = items.findIndex((item) => item.value === current);
  return (
    <RadioGroup<T>
      name={name}
      disabled={disabled}
      aria-label={label}
      value={current}
      onValueChange={(next) => {
        if (value === undefined) set(next);
        onValueChange?.(next);
      }}
      className={[css.base, css.segments, className].join(" ")}
      style={
        { "--count": items.length || 1, "--index": index } as CSSProperties
      }
    >
      {index >= 0 && <span aria-hidden className={css.slide} />}
      {items.map((item) => (
        <Radio.Root
          key={item.value}
          value={item.value}
          disabled={item.disabled}
          className={css.segment}
        >
          <span>{item.label}</span>
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
/** Single-select field. Pass null to clear a controlled value. */
export type SelectProps<T extends string = string> = ChoiceProps<T> & {
  value?: T | null;
  defaultValue?: T | null;
  onValueChange?: (value: T | null) => void;
  placeholder?: string;
  required?: boolean;
};
/**
 * Anchored choice list with typeahead. Use unique string values. An empty list disables the trigger.
 *
 * @example
 * ```tsx
 * (
 *     <Select
 *       label="List"
 *       items={[
 *         { value: "work", label: "Work" },
 *         { value: "home", label: "Home" },
 *       ]}
 *     />
 *   )
 * ```
 */
export function Select<T extends string>({
  label,
  items,
  className,
  placeholder: customPlaceholder,
  ...props
}: SelectProps<T>) {
  const { messages } = useI18n();
  const placeholder = customPlaceholder ?? messages.choose;
  return (
    <Menu.Root<T>
      {...props}
      disabled={props.disabled || items.length === 0}
      items={items}
      modal={false}
    >
      <Menu.Trigger
        aria-label={label}
        className={[css.base, css.trigger, className].join(" ")}
      >
        <Menu.Value className={css.value} placeholder={placeholder} />
        <ChevronDown size={16} aria-hidden />
      </Menu.Trigger>
      {/* Keep options adjacent to the trigger in tab order without hidden portal guards. */}
      <Menu.Positioner
        positionMethod="fixed"
        className={css.position}
        alignItemWithTrigger={false}
        sideOffset={6}
        align="start"
      >
        <Menu.Popup className={css.popup}>
          <Menu.List aria-label={label} className={css.list}>
            {items.map((item) => (
              <Menu.Item
                className={css.option}
                key={item.value}
                value={item.value}
                disabled={item.disabled}
              >
                <Menu.ItemText className={css.value}>
                  {item.label}
                </Menu.ItemText>
                <Menu.ItemIndicator className={css.tick}>
                  <Check size={16} />
                </Menu.ItemIndicator>
              </Menu.Item>
            ))}
          </Menu.List>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Root>
  );
}
