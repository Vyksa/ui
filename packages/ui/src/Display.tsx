import { useI18n } from "./I18n.js";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type ComponentProps,
} from "react";
import { Accordion as A } from "@base-ui/react/accordion";
import { ChevronDown, Info, Inbox } from "lucide-react";
import css from "./Kit.module.css";
/** Status colors. Always include a text equivalent for color. */
export type Tone = "neutral" | "accent" | "success" | "danger";
/**
 * Small inline status or category.
 *
 * @example
 * ```tsx
 * <Badge tone="success">Complete</Badge>
 * ```
 */
export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <span className={css.badge} data-tone={tone}>
      {children}
    </span>
  );
}
/**
 * Avatar with a stable size and initials fallback for failed or missing photos.
 *
 * @example
 * ```tsx
 * <Avatar name="Ada Lovelace" size={32} />
 * ```
 */
export function Avatar({
  name,
  src,
  size = 38,
}: {
  name: string;
  src?: string;
  size?: number;
}) {
  const [failed, set] = useState<string>();
  return (
    <span
      className={css.avatar}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      role="img"
      aria-label={name}
    >
      {src && failed !== src ? (
        <img alt="" src={src} onError={() => set(src)} />
      ) : (
        name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((s) => Array.from(s)[0])
          .join("")
          .toUpperCase()
      )}
    </span>
  );
}
/**
 * Scrollable semantic table. Provide thead, tbody and an accessible name.
 *
 * @example
 * ```tsx
 * (
 *     <Table aria-label="Books">
 *       <thead>
 *         <tr>
 *           <th>Books</th>
 *           <th>Total</th>
 *         </tr>
 *       </thead>
 *       <tbody>
 *         <tr>
 *           <td>This week</td>
 *           <td>12</td>
 *         </tr>
 *         <tr>
 *           <td>Last week</td>
 *           <td>9</td>
 *         </tr>
 *       </tbody>
 *     </Table>
 *   )
 * ```
 */
export function Table({ className, ...props }: ComponentProps<"table">) {
  const { messages } = useI18n();
  const viewport = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  useEffect(() => {
    const box = viewport.current;
    if (!box) return;
    // A table that fits should not add a tab stop. Watch both content and container.
    const measure = () => setOverflow(box.scrollWidth > box.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    if (box.firstElementChild) observer.observe(box.firstElementChild);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className={css.tableWrap}
      ref={viewport}
      tabIndex={overflow ? 0 : undefined}
      role={overflow ? "group" : undefined}
      aria-label={
        overflow ? (props["aria-label"] ?? messages.scrollableTable) : undefined
      }
      aria-labelledby={overflow ? props["aria-labelledby"] : undefined}
    >
      <table {...props} className={[css.table, className].join(" ")} />
    </div>
  );
}
/**
 * Collapsible sections. Use unique string values and an array for defaultValue.
 *
 * @example
 * ```tsx
 * (
 *     <Accordion
 *       items={[
 *         { value: "a", title: "Delivery", content: "Two business days" },
 *         { value: "b", title: "Pickup", content: "Weekdays until 6 pm" },
 *       ]}
 *     />
 *   )
 * ```
 */
export function Accordion({
  items,
  multiple,
  headingLevel = 2,
  defaultValue,
}: {
  items: readonly { value: string; title: string; content: ReactNode }[];
  multiple?: boolean;
  /** Match the surrounding section hierarchy. Defaults to a second-level heading. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  defaultValue?: string[];
}) {
  const Heading = `h${headingLevel}` as const;
  return (
    <A.Root
      className={css.accordion}
      multiple={multiple}
      defaultValue={defaultValue}
    >
      {items.map((o) => (
        <A.Item value={o.value} key={o.value}>
          <A.Header render={<Heading />}>
            <A.Trigger>
              {o.title}
              <ChevronDown size={16} />
            </A.Trigger>
          </A.Header>
          <A.Panel className={css.panel}>
            <div>{o.content}</div>
          </A.Panel>
        </A.Item>
      ))}
    </A.Root>
  );
}
/**
 * Inline feedback. Use danger for urgent messages announced as alerts.
 *
 * @example
 * ```tsx
 * (
 *     <Alert tone="neutral" title="Note">
 *       Review your list.
 *     </Alert>
 *   )
 * ```
 */
export function Alert({
  title,
  children,
  tone = "neutral",
}: {
  title: string;
  children?: ReactNode;
  tone?: Tone;
}) {
  return (
    <div
      className={css.alert}
      data-tone={tone}
      role={tone === "danger" ? "alert" : "status"}
    >
      <Info size={17} aria-hidden />
      <div>
        <strong>{title}</strong>
        {children && <div>{children}</div>}
      </div>
    </div>
  );
}
/**
 * Determinate progress with a bounded numeric value.
 *
 * @example
 * ```tsx
 * <Progress label="Completion" value={61} />
 * ```
 */
export function Progress({
  label,
  value,
  max = 100,
}: {
  label: string;
  value: number;
  max?: number;
}) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const safe = Math.max(0, Math.min(limit, Number.isFinite(value) ? value : 0));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={limit}
      className={css.progress}
    >
      <div style={{ width: (safe / limit) * 100 + "%" }} />
    </div>
  );
}
/**
 * Busy indicator for short operations.
 *
 * @example
 * ```tsx
 * <Spinner label="Syncing" size={20} />
 * ```
 */
export function Spinner({
  label: customLabel,
  size = 20,
}: {
  label?: string;
  size?: number;
}) {
  const { messages } = useI18n();
  const label = customLabel ?? messages.loading;
  return (
    <span
      className={css.spinner}
      style={{ width: size, height: size }}
      role="status"
      aria-label={label}
    />
  );
}
/**
 * Decorative content placeholder. Set aria-busy on the enclosing region.
 *
 * @example
 * ```tsx
 * (
 *     <Stack aria-busy>
 *       {Array.from({ length: 2 }, (_, i) => (
 *         <Skeleton key={i} width={100 - i * 15 + "%"} />
 *       ))}
 *     </Stack>
 *   )
 * ```
 */
export function Skeleton({
  width = "100%",
  height = 14,
}: {
  width?: number | string;
  height?: number | string;
}) {
  return <div aria-hidden className={css.skeleton} style={{ width, height }} />;
}
/**
 * Centered empty state with optional explanation and recovery action.
 *
 * @example
 * ```tsx
 * <EmptyState title="No tasks" description="Your list is clear." />
 * ```
 */
export function EmptyState({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className={css.blank}>
      <Inbox size={24} aria-hidden />
      <strong>{title}</strong>
      {description && <span>{description}</span>}
      {children}
    </div>
  );
}
