import type { ComponentProps, CSSProperties } from "react";
import css from "./Kit.module.css";
type Box = ComponentProps<"div">;
type Flow = Box &
  Pick<
    CSSProperties,
    "gap" | "alignItems" | "justifyContent" | "flexWrap" | "flexDirection"
  >;
const cls = (...a: (string | undefined)[]) => a.filter(Boolean).join(" ");
/**
 * Flex row with a token-sized gap. Numeric spacing is in pixels.
 *
 * @example
 * ```tsx
 * (
 *     <Flex gap={6}>
 *       <Badge>One</Badge>
 *       <Badge tone="accent">Two</Badge>
 *     </Flex>
 *   )
 * ```
 */
export function Flex({
  gap = "var(--vyksa-space-4)",
  alignItems,
  justifyContent,
  flexWrap,
  flexDirection,
  style,
  ...props
}: Flow) {
  return (
    <div
      {...props}
      style={{
        display: "flex",
        gap,
        alignItems,
        justifyContent,
        flexWrap,
        flexDirection,
        minWidth: 0,
        ...style,
      }}
    />
  );
}
/**
 * Vertical flow. Use gap to space siblings without margins.
 *
 * @example
 * ```tsx
 * (
 *     <Stack gap={6}>
 *       <Badge>One</Badge>
 *       <Badge tone="accent">Two</Badge>
 *     </Stack>
 *   )
 * ```
 */
export function Stack(props: Flow) {
  return <Flex flexDirection="column" {...props} />;
}
/**
 * Equal columns or a custom CSS grid template. Defaults to responsive 220px tracks.
 *
 * @example
 * ```tsx
 * (
 *     <Grid columns={2}>
 *       <Badge>One</Badge>
 *       <Badge tone="accent">Two</Badge>
 *     </Grid>
 *   )
 * ```
 */
export function Grid({
  columns = "repeat(auto-fit,minmax(min(220px,100%),1fr))",
  gap = "var(--vyksa-space-4)",
  style,
  ...props
}: Box & { columns?: number | string; gap?: CSSProperties["gap"] }) {
  return (
    <div
      {...props}
      style={{
        display: "grid",
        gridTemplateColumns:
          typeof columns === "number"
            ? "repeat(" + columns + ",minmax(0,1fr))"
            : columns,
        gap,
        ...style,
      }}
    />
  );
}
/**
 * Centered content region with a maximum inline size and built-in gutters.
 *
 * @example
 * ```tsx
 * (
 *     <Container maxWidth={220}>
 *       <Badge>One</Badge>
 *       <Badge tone="accent">Two</Badge>
 *     </Container>
 *   )
 * ```
 */
export function Container({
  maxWidth = 1120,
  style,
  ...props
}: Box & { maxWidth?: CSSProperties["maxWidth"] }) {
  return (
    <div
      {...props}
      style={{
        boxSizing: "border-box",
        width: "100%",
        maxWidth,
        marginInline: "auto",
        paddingInline: "var(--vyksa-space-4)",
        ...style,
      }}
    />
  );
}
/**
 * Bounded keyboard-scrollable region. Supply an accessible name via label.
 *
 * @example
 * ```tsx
 * (
 *     <ScrollArea label="Activity 1" maxHeight={86}>
 *       <Stack>
 *         {Array.from({ length: 12 }, (_, i) => (
 *           <Text key={i}>Session {i + 1}</Text>
 *         ))}
 *       </Stack>
 *     </ScrollArea>
 *   )
 * ```
 */
export function ScrollArea({
  label,
  maxHeight = 240,
  style,
  className,
  ...props
}: Box & { label: string; maxHeight?: CSSProperties["maxHeight"] }) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      {...props}
      className={cls(css.scroll, className)}
      style={{ maxHeight, ...style }}
    />
  );
}
/**
 * Groups related actions with a shared accessible name.
 *
 * @example
 * ```tsx
 * (
 *     <ButtonGroup label="Editing">
 *       <Button variant="secondary">Cancel</Button>
 *       <Button>Save</Button>
 *     </ButtonGroup>
 *   )
 * ```
 */
export function ButtonGroup({ label, ...props }: Box & { label: string }) {
  return (
    <Flex role="group" aria-label={label} gap={6} flexWrap="wrap" {...props} />
  );
}
/**
 * Inline type scale for captions, body copy, headings and numeric readouts.
 *
 * @example
 * ```tsx
 * <Text variant="heading">Today</Text>
 * ```
 */
export function Text({
  variant = "body",
  className,
  ...props
}: ComponentProps<"span"> & {
  variant?: "body" | "caption" | "heading" | "number";
}) {
  return <span className={cls(css.text, css[variant], className)} {...props} />;
}
