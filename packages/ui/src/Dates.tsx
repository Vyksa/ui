import { useI18n } from "./I18n.js";
import {
  Calendar as Month,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  Heading,
  Button,
  DatePicker as DateControl,
  DateRangePicker as RangeControl,
  DateInput,
  DateSegment,
  Group,
  Label,
  Dialog,
  Popover,
  TimeField,
  RangeCalendar,
  FieldError,
} from "react-aria-components";
import {
  parseDate,
  parseTime,
  type CalendarDate,
  type Time,
} from "@internationalized/date";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import css from "./Dates.module.css";

/** Civil date strings use YYYY-MM-DD. Omit value for uncontrolled use or pass null to clear. */
export type DateProps = {
  label: string;
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (value: string | null) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
};
type FieldOptions = { name?: string; required?: boolean };
function limits({
  min,
  max,
  disabled,
}: Pick<DateProps, "min" | "max" | "disabled">) {
  return {
    minValue: min ? parseDate(min) : undefined,
    maxValue: max ? parseDate(max) : undefined,
    isDisabled: disabled,
  };
}
// A calendar date never passes through a UTC instant, so midnight stays on the same day.
function single(p: DateProps) {
  return {
    ...limits(p),
    value: p.value ? parseDate(p.value) : p.value === null ? null : undefined,
    defaultValue: p.defaultValue ? parseDate(p.defaultValue) : undefined,
    onChange: (v: CalendarDate | null) =>
      p.onValueChange?.(v?.toString() ?? null),
  };
}
function Days() {
  const { messages } = useI18n();
  return (
    <>
      <div className={css.bar}>
        <Button slot="previous" aria-label={messages.previousMonth}>
          <ChevronLeft size={17} />
        </Button>
        <Heading />
        <Button slot="next" aria-label={messages.nextMonth}>
          <ChevronRight size={17} />
        </Button>
      </div>
      <CalendarGrid className={css.month}>
        <CalendarGridHeader>
          {(day) => <CalendarHeaderCell>{day}</CalendarHeaderCell>}
        </CalendarGridHeader>
        <CalendarGridBody>
          {(date) => <CalendarCell date={date} className={css.day} />}
        </CalendarGridBody>
      </CalendarGrid>
    </>
  );
}
/**
 * Inline monthly calendar with locale-aware keyboard navigation.
 *
 * @example
 * ```tsx
 * <Calendar label="Choose a day" />
 * ```
 */
export function Calendar(p: DateProps) {
  return (
    <Month<CalendarDate>
      {...single(p)}
      aria-label={p.label}
      className={css.calendar}
      visibleDuration={{ months: 1 }}
    >
      <Days />
    </Month>
  );
}
function Segments({ slot }: { slot?: "start" | "end" }) {
  return (
    <DateInput slot={slot} className={css.segments}>
      {(part) => <DateSegment className={css.part} segment={part} />}
    </DateInput>
  );
}
function PickerButton() {
  return (
    <Button className={css.open}>
      <CalendarDays size={17} />
    </Button>
  );
}
/**
 * A typed date field and an anchored calendar. min and max are inclusive.
 *
 * @example
 * ```tsx
 * <DatePicker label="Due date" defaultValue="2026-12-18" />
 * ```
 */
export function DatePicker({ name, required, ...p }: DateProps & FieldOptions) {
  return (
    <DateControl<CalendarDate>
      {...single(p)}
      name={name}
      isRequired={required}
      className={css.field}
    >
      <Label>{p.label}</Label>
      <Group className={css.group}>
        <Segments />
        <PickerButton />
      </Group>
      <FieldError className={css.error} />
      <Popover className={css.popup}>
        <Dialog>
          <Month className={css.calendar}>
            <Days />
          </Month>
        </Dialog>
      </Popover>
    </DateControl>
  );
}
/** Inclusive local calendar interval. */
export type DateRange = { start: string; end: string };
function interval(v: DateRange | null | undefined) {
  return v ? { start: parseDate(v.start), end: parseDate(v.end) } : v;
}
/**
 * Start and end fields with an interactive range calendar.
 *
 * @example
 * ```tsx
 * (
 *     <DateRangePicker
 *       label="Stay"
 *       defaultValue={{ start: "2027-02-05", end: "2027-02-12" }}
 *     />
 *   )
 * ```
 */
export function DateRangePicker({
  label,
  value,
  defaultValue,
  onValueChange,
  required,
  startName,
  endName,
  ...p
}: Omit<DateProps, "value" | "defaultValue" | "onValueChange"> & {
  value?: DateRange | null;
  defaultValue?: DateRange;
  onValueChange?: (range: DateRange | null) => void;
  required?: boolean;
  startName?: string;
  endName?: string;
}) {
  return (
    <RangeControl<CalendarDate>
      {...limits(p)}
      startName={startName}
      endName={endName}
      isRequired={required}
      value={interval(value)}
      defaultValue={interval(defaultValue) ?? undefined}
      onChange={(v) =>
        onValueChange?.(
          v ? { start: v.start.toString(), end: v.end.toString() } : null,
        )
      }
      className={css.field}
    >
      <Label>{label}</Label>
      <Group className={css.group}>
        <Segments slot="start" />
        <span aria-hidden>–</span>
        <Segments slot="end" />
        <PickerButton />
      </Group>
      <FieldError className={css.error} />
      <Popover className={css.popup}>
        <Dialog>
          <RangeCalendar className={[css.range, css.calendar].join(" ")}>
            <Days />
          </RangeCalendar>
        </Dialog>
      </Popover>
    </RangeControl>
  );
}
/**
 * Keyboard-editable hours and minutes. Values use HH:mm in either display cycle.
 *
 * @example
 * ```tsx
 * <TimePicker label="Wake up" defaultValue="07:30" />
 * ```
 */
export function TimePicker({
  label,
  value,
  defaultValue,
  onValueChange,
  disabled,
  name,
  required,
  hourCycle = 24,
}: Omit<DateProps, "min" | "max"> & FieldOptions & { hourCycle?: 12 | 24 }) {
  return (
    <TimeField<Time>
      className={css.field}
      name={name}
      isDisabled={disabled}
      isRequired={required}
      hourCycle={hourCycle}
      granularity="minute"
      value={value ? parseTime(value) : value === null ? null : undefined}
      defaultValue={defaultValue ? parseTime(defaultValue) : undefined}
      onChange={(v) => onValueChange?.(v?.toString().slice(0, 5) ?? null)}
    >
      <Label>{label}</Label>
      <Group className={css.group}>
        <Segments />
      </Group>
      <FieldError className={css.error} />
    </TimeField>
  );
}
