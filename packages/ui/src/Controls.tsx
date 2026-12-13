import { useI18n } from "./I18n.js";
import { useId } from "react";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { Checkbox as C } from "@base-ui/react/checkbox";
import { Switch as S } from "@base-ui/react/switch";
import { Tooltip as T } from "@base-ui/react/tooltip";

import css from "./ui.module.css";
const cx = (...names: (string | undefined)[]) =>
  names.filter(Boolean).join(" ");
/** Native button attributes plus size and variant. The default type is button. */
export type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
};
/**
 * Primary action with a fixed outer edge. Set type to submit to submit a form.
 *
 * @example
 * ```tsx
 * <Button>Save changes</Button>
 * ```
 */
export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(css.button, css[variant], css[size], className)}
      {...props}
    />
  );
}
/**
 * Square action. Supply an aria-label that describes the action.
 *
 * @example
 * ```tsx
 * (
 *     <IconButton aria-label="Create">
 *       <Plus />
 *     </IconButton>
 *   )
 * ```
 */
export function IconButton({
  variant = "secondary",
  className,
  ...props
}: ButtonProps & { "aria-label": string }) {
  return (
    <Button variant={variant} className={cx(css.icon, className)} {...props} />
  );
}
/**
 * Native single-line input with an inset focus ring. Pair it with Field for errors.
 *
 * @example
 * ```tsx
 * <Input aria-label="Search" type="search" placeholder="Search" />
 * ```
 */
export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cx(css.field, className)} {...props} />;
}
/**
 * Multiline input with native rows, validation and vertical resizing.
 *
 * @example
 * ```tsx
 * <Textarea aria-label="Notes" rows={3} />
 * ```
 */
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cx(css.field, css.area, className)} {...props} />;
}
/**
 * A padded surface for related content. Pass standard div props.
 *
 * @example
 * ```tsx
 * <Card>Saved to drafts</Card>
 * ```
 */
export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(css.card, className)} {...props} />;
}
/**
 * Horizontal thematic break with token-based spacing.
 *
 * @example
 * ```tsx
 * (
 *     <div>
 *       Morning
 *       <Separator />
 *       Evening
 *     </div>
 *   )
 * ```
 */
export function Separator({ className, ...props }: ComponentProps<"hr">) {
  return <hr className={cx(css.line, className)} {...props} />;
}
type Labeled<P> = Omit<P, "children" | "className" | "render"> & {
  children?: ReactNode;
  className?: string;
};
/**
 * Labeled checkbox. Pass indeterminate for a partially selected group.
 *
 * @example
 * ```tsx
 * <Checkbox defaultChecked>Review budget</Checkbox>
 * ```
 */
export function Checkbox({
  children,
  className,
  indeterminate,
  ...props
}: Labeled<C.Root.Props>) {
  return (
    <label className={cx(css.label, className)}>
      <C.Root className={css.check} indeterminate={indeterminate} {...props}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <circle
            className={css.ring}
            cx="12"
            cy="12"
            r="10.75"
            pathLength="1"
          />
          <circle className={css.core} cx="12" cy="12" r="8.5" />
          <path
            className={css.mark}
            d={indeterminate ? "M8 12H16" : "M8 12.2l2.7 2.7 5.5-6"}
            pathLength="1"
          />
        </svg>
      </C.Root>
      {children}
    </label>
  );
}
/**
 * Immediate on/off setting. Use checked and onCheckedChange for controlled mode.
 *
 * @example
 * ```tsx
 * <Switch>Daily reminders</Switch>
 * ```
 */
export function Switch({
  children,
  className,
  ...props
}: Labeled<S.Root.Props>) {
  return (
    <label className={cx(css.label, className)}>
      <S.Root className={css.switch} {...props}>
        <S.Thumb className={css.thumb} />
      </S.Root>
      {children}
    </label>
  );
}
/**
 * Short description shown on hover or keyboard focus. The trigger must forward its ref and props.
 *
 * @example
 * ```tsx
 * (
 *     <Tooltip content="Create task" side="top">
 *       <IconButton aria-label="Create task">
 *         <Plus />
 *       </IconButton>
 *     </Tooltip>
 *   )
 * ```
 */
export function Tooltip({
  children,
  content,
  side = "top",
}: {
  children: ReactElement;
  content: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
}) {
  const { messages } = useI18n();
  const id = useId();
  return (
    <T.Root>
      <T.Trigger aria-describedby={id} render={children} />
      <T.Portal keepMounted>
        <T.Positioner side={side} sideOffset={7} className={css.position}>
          <div role="region" aria-label={messages.tooltip}>
            <T.Popup role="tooltip" id={id} className={css.tip}>
              {content}
            </T.Popup>
          </div>
        </T.Positioner>
      </T.Portal>
    </T.Root>
  );
}
