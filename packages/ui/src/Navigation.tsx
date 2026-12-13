import { useI18n } from "./I18n.js";
import type { ReactNode } from "react";
import { Tabs as Base } from "@base-ui/react/tabs";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { IconButton } from "./Controls.js";
import css from "./Kit.module.css";
/**
 * Content sections with stable values. Arrow keys can focus disabled tabs for discovery, but cannot activate them.
 *
 * @example
 * ```tsx
 * (
 *     <Tabs
 *       label="Tasks"
 *       defaultValue="Work"
 *       items={["Work", "Home", "All"].map((value) => ({
 *         value,
 *         label: value,
 *         content: value + " tasks",
 *       }))}
 *     />
 *   )
 * ```
 */
export function Tabs({
  label,
  items,
  ...props
}: {
  label: string;
  items: readonly {
    label: string;
    value: string;
    content: ReactNode;
    disabled?: boolean;
  }[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}) {
  return (
    <Base.Root
      className={css.tabs}
      defaultValue={items.find((i) => !i.disabled)?.value}
      {...props}
      onValueChange={(v) => {
        if (typeof v === "string") props.onValueChange?.(v);
      }}
    >
      <Base.List className={css.tablist} aria-label={label}>
        {items.map((o) => (
          <Base.Tab key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </Base.Tab>
        ))}
        <Base.Indicator className={css.underline} />
      </Base.List>
      {items.map((o) => (
        <Base.Panel className={css.tabPanel} key={o.value} value={o.value}>
          {o.content}
        </Base.Panel>
      ))}
    </Base.Root>
  );
}
/** Ordered route links with an optional current destination. */
export type NavigationProps = {
  label: string;
  items: readonly { label: string; href: string }[];
  current?: string;
};
function Links({
  items,
  label,
  current,
  vertical,
}: { vertical?: boolean } & NavigationProps) {
  return (
    <nav aria-label={label} className={vertical ? css.sidebar : css.nav}>
      {items.map((i) => (
        <a
          key={i.href}
          aria-current={current === i.href ? "page" : undefined}
          href={i.href}
        >
          {i.label}
        </a>
      ))}
    </nav>
  );
}
/**
 * Horizontal route navigation that wraps at smaller sizes.
 *
 * @example
 * ```tsx
 * (
 *     <NavigationMenu
 *       label="Destinations 1"
 *       current="#Desk"
 *       items={[
 *         { href: "#Desk", label: "Desk" },
 *         { href: "#Overview", label: "Overview" },
 *         { href: "#Examples", label: "Examples" },
 *       ]}
 *     />
 *   )
 * ```
 */
export function NavigationMenu(props: NavigationProps) {
  return <Links {...props} />;
}
/**
 * Vertical navigation for a page or application section.
 *
 * @example
 * ```tsx
 * (
 *     <Sidebar
 *       label="Side links 1"
 *       current="#Desk"
 *       items={[
 *         { href: "#Desk", label: "Desk" },
 *         { href: "#Overview", label: "Overview" },
 *         { href: "#Examples", label: "Examples" },
 *       ]}
 *     />
 *   )
 * ```
 */
export function Sidebar(props: NavigationProps) {
  return <Links vertical {...props} />;
}
/**
 * Path to the current page. The final item is rendered as text.
 *
 * @example
 * ```tsx
 * (
 *     <Breadcrumbs
 *       label="Path 1"
 *       items={[
 *         { href: "#Desk", label: "Desk" },
 *         { href: "#Overview", label: "Overview" },
 *         { href: "#Examples", label: "Examples" },
 *       ]}
 *     />
 *   )
 * ```
 */
export function Breadcrumbs({
  items,
  label: customLabel,
}: {
  items: readonly { label: string; href?: string }[];
  label?: string;
}) {
  const { messages } = useI18n();
  const label = customLabel ?? messages.breadcrumbs;
  return (
    <nav aria-label={label} className={css.crumbs}>
      {items.map(({ label, href }, i) => (
        <span key={i}>
          {i > 0 && <ChevronRight size={13} aria-hidden />}
          {href && i < items.length - 1 ? (
            <a href={href}>{label}</a>
          ) : (
            <span aria-current={i === items.length - 1 ? "page" : undefined}>
              {label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
/**
 * One-based pagination for a controlled page number.
 *
 * @example
 * ```tsx
 * function Example() {
 *   const [page, set] = useState(1);
 *   return (
 *     <Pagination label="Pages 1" page={page} pages={6} onPageChange={set} />
 *   );
 * }
 * ```
 */
export function Pagination({
  page,
  pages,
  onPageChange,
  label: customLabel,
}: {
  page: number;
  pages: number;
  onPageChange: (page: number) => void;
  label?: string;
}) {
  const { messages } = useI18n();
  const label = customLabel ?? messages.pagination;
  // Keep the focused arrow in the tab order when it reaches the page boundary.
  return (
    <nav className={css.pagination} aria-label={label}>
      <IconButton
        size="sm"
        aria-label={messages.previousPage}
        aria-disabled={page <= 1}
        onClick={() => {
          if (page > 1) onPageChange(page - 1);
        }}
      >
        <ChevronLeft />
      </IconButton>
      <span aria-live="polite">
        {page} / {pages}
      </span>
      <IconButton
        size="sm"
        aria-label={messages.nextPage}
        aria-disabled={page >= pages}
        onClick={() => {
          if (page < pages) onPageChange(page + 1);
        }}
      >
        <ChevronRight />
      </IconButton>
    </nav>
  );
}
