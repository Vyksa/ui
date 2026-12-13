import { useI18n } from "./I18n.js";
import {
  useId,
  useRef,
  useEffect,
  useState,
  cloneElement,
  type ReactElement,
  type ReactNode,
  type ComponentProps,
} from "react";
import { RadioGroup as Group } from "@base-ui/react/radio-group";
import { Radio } from "@base-ui/react/radio";
import { Combobox as C } from "@base-ui/react/combobox";
import { ChevronDown, Check } from "lucide-react";
import { Button, type ButtonProps } from "./Controls.js";
import type { Choice } from "./Adjustments.js";
import css from "./Kit.module.css";
import adjust from "./Adjustments.module.css";
import controls from "./ui.module.css";

/**
 * Pressable binary action. Set pressed for controlled use or defaultPressed for local state.
 *
 * @example
 * ```tsx
 * <Toggle>Pin to top</Toggle>
 * ```
 */
export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  ...props
}: ButtonProps & {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}) {
  const [state, set] = useState(defaultPressed);
  const active = pressed ?? state;
  return (
    <Button
      variant="secondary"
      {...props}
      aria-pressed={active}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (pressed === undefined) set(!active);
        onPressedChange?.(!active);
      }}
    />
  );
}
/**
 * Associates one text control with its label, hint and validation error.
 *
 * @example
 * ```tsx
 * (
 *     <Field label="Email" hint="For reminders">
 *       <Input type="email" placeholder="you@example.com" />
 *     </Field>
 *   )
 * ```
 */
export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactElement<ComponentProps<"input"> | ComponentProps<"textarea">>;
}) {
  // Preserve existing descriptions (for example units) when adding validation feedback.
  const uid = useId(),
    id = children.props.id ?? uid,
    feedback = uid + "-help";
  return (
    <div className={css.field}>
      <label htmlFor={id}>{label}</label>
      {cloneElement(children, {
        id,
        "aria-invalid": error ? true : children.props["aria-invalid"],
        "aria-describedby":
          [children.props["aria-describedby"], error || hint ? feedback : null]
            .filter(Boolean)
            .join(" ") || undefined,
      })}
      {(hint || error) && (
        <span
          id={feedback}
          aria-live="polite"
          className={error ? css.error : css.muted}
        >
          {error || hint}
        </span>
      )}
    </div>
  );
}
/**
 * Keyboard-navigable single choice group with an optional form name.
 *
 * @example
 * ```tsx
 * (
 *     <RadioGroup
 *       label="Plan"
 *       items={[
 *         { value: "m", label: "Monthly" },
 *         { value: "y", label: "Yearly" },
 *       ]}
 *       defaultValue="m"
 *     />
 *   )
 * ```
 */
export function RadioGroup<T extends string>({
  items,
  label,
  ...props
}: Pick<
  Group.Props<T>,
  "name" | "disabled" | "required" | "value" | "defaultValue" | "onValueChange"
> & { label: string; items: readonly Choice<T>[] }) {
  return (
    <Group<T> aria-label={label} className={css.radios} {...props}>
      {items.map((o) => (
        <label key={o.value}>
          <Radio.Root
            className={css.radio}
            value={o.value}
            disabled={o.disabled}
          ></Radio.Root>
          {o.label}
        </label>
      ))}
    </Group>
  );
}
// A no-results message is a live status, not a selectable option.
function SearchInput({
  label,
  placeholder,
  open,
}: {
  label: string;
  placeholder: string;
  open: boolean;
}) {
  const { messages } = useI18n();
  const matches = C.useFilteredItems<string>();
  const expanded = open && matches.length > 0;
  return (
    <>
      <C.Input
        aria-label={label}
        aria-expanded={expanded}
        placeholder={placeholder}
        className={controls.field}
      />
      <C.Trigger aria-label={messages.showOptions} aria-expanded={expanded}>
        <ChevronDown size={16} />
      </C.Trigger>
    </>
  );
}
/**
 * Search a list of unique strings and submit the selected item.
 *
 * @example
 * ```tsx
 * (
 *     <Combobox
 *       label="City"
 *       items={["Paris", "Porto", "Seoul", "Vienna"]}
 *       placeholder="Search cities"
 *     />
 *   )
 * ```
 */
export function Combobox({
  label,
  items,
  placeholder: customPlaceholder,
  ...props
}: {
  label: string;
  items: readonly string[];
  placeholder?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}) {
  const { locale, messages } = useI18n();
  const placeholder = customPlaceholder ?? messages.search;
  // C.Popup isolates everything outside the list even with modal=false.
  // Keep the list nonmodal and dismiss it when focus leaves the input group.
  const actions = useRef<C.Root.Actions>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  // Finish the exit transition before releasing the portal. A quick reopen
  // cancels the pending cleanup, including when motion is reduced.
  useEffect(() => {
    if (open || !panel.current) return;
    let cancelled = false;
    const transitions = panel.current.getAnimations?.() ?? [];
    Promise.allSettled(transitions.map((animation) => animation.finished)).then(
      () => {
        if (!cancelled) actions.current?.unmount();
      },
    );
    return () => {
      cancelled = true;
    };
  }, [open]);
  return (
    <C.Root<string>
      locale={locale}
      items={items}
      {...props}
      actionsRef={actions}
      open={open}
      onOpenChange={(next, details) => {
        if (!next) details.preventUnmountOnClose();
        setOpen(next);
      }}
    >
      <C.InputGroup
        className={css.combo}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            actions.current?.close();
        }}
      >
        <SearchInput open={open} label={label} placeholder={placeholder} />
      </C.InputGroup>
      <C.Portal>
        <C.Positioner sideOffset={6} className={adjust.position}>
          <div
            ref={panel}
            inert={!open}
            data-ending-style={!open ? "" : undefined}
            role="region"
            aria-label={messages.suggestions(label)}
            className={adjust.popup}
          >
            <C.Empty className={css.empty}>{messages.noResults}</C.Empty>
            <C.List aria-label={label} className={adjust.list}>
              {(item: string) => (
                <C.Item key={item} value={item} className={adjust.option}>
                  {item}
                  <C.ItemIndicator>
                    <Check size={15} />
                  </C.ItemIndicator>
                </C.Item>
              )}
            </C.List>
          </div>
        </C.Positioner>
      </C.Portal>
    </C.Root>
  );
}
/**
 * OS file chooser. Pass onFiles to process the selected files locally. No upload is performed.
 *
 * @example
 * ```tsx
 * <FileUpload label="Add a photo" accept="image/*" />
 * ```
 */
export function FileUpload({
  label,
  accept,
  multiple,
  disabled,
  name,
  onFiles,
}: {
  label: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  name?: string;
  onFiles?: (files: File[]) => void;
}) {
  const [info, set] = useState("");
  return (
    <label className={css.files}>
      {label}
      <input
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          set(files.map((f) => f.name).join(", "));
          onFiles?.(files);
        }}
      />
      {info && <small>{info}</small>}
    </label>
  );
}
/**
 * Native color well with a live hex readout. Use six-digit hex values.
 *
 * @example
 * ```tsx
 * <ColorPicker label="Accent" />
 * ```
 */
export function ColorPicker({
  label,
  value,
  defaultValue = "#cc420c",
  onValueChange,
  ...props
}: Pick<ComponentProps<"input">, "name" | "disabled"> & {
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (color: string) => void;
}) {
  const [local, set] = useState(defaultValue);
  return (
    <label className={css.color}>
      {label}
      <code>{value ?? local}</code>
      <input
        type="color"
        {...props}
        value={value ?? local}
        onChange={(e) => {
          if (value === undefined) set(e.target.value);
          onValueChange?.(e.target.value);
        }}
      />
    </label>
  );
}
