import { useI18n } from "./I18n.js";
import {
  useId,
  useState,
  useRef,
  type ComponentProps,
  type ReactNode,
} from "react";
import { ContextMenu as M } from "@base-ui/react/context-menu";
import { Dialog as D } from "@base-ui/react/dialog";
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from "lucide-react";
import { Dialog, DropdownMenu } from "./Overlays.js";
import { Input } from "./Controls.js";
import { Table } from "./Display.js";
import { Pagination } from "./Navigation.js";
import css from "./Kit.module.css";
import overlay from "./Overlays.module.css";

/**
 * Edge sheet sharing Dialog’s focus management, close actions and titles.
 *
 * @example
 * ```tsx
 * (
 *     <Drawer.Root>
 *       <Drawer.Trigger render={<Button>Settings</Button>} />
 *       <Drawer.Content side="right">
 *         <Stack>
 *           <Drawer.Title>Settings</Drawer.Title>
 *           <Checkbox>Sync calendar</Checkbox>
 *           <Drawer.Close render={<Button>Done</Button>} />
 *         </Stack>
 *       </Drawer.Content>
 *     </Drawer.Root>
 *   )
 * ```
 */
export const Drawer = {
  ...Dialog,
  Content: ({
    children,
    side = "right",
  }: {
    children: ReactNode;
    side?: "right" | "left" | "bottom";
  }) => (
    <D.Portal>
      <D.Backdrop className={overlay.shade} />
      <D.Popup
        data-edge={side}
        className={[overlay.panel, css.drawer].join(" ")}
      >
        {children}
      </D.Popup>
    </D.Portal>
  ),
};

/**
 * Contextual actions opened by right click or long press. Include a keyboard-accessible alternative.
 *
 * @example
 * ```tsx
 * function Example() {
 *   const [last, set] = useState("Choose an action");
 *   return (
 *     <Stack>
 *       <ContextMenu.Root>
 *         <ContextMenu.Trigger
 *           tabIndex={0}
 *           style={{ padding: 14, border: "1px dashed", borderRadius: 8 }}
 *         >
 *           Right-click or press Shift + F10
 *         </ContextMenu.Trigger>
 *         <ContextMenu.Content>
 *           <ContextMenu.Item onClick={() => set("Copied")}>
 *             Copy
 *           </ContextMenu.Item>
 *           <ContextMenu.Separator />
 *           <ContextMenu.Item onClick={() => set("Open")}>Open</ContextMenu.Item>
 *         </ContextMenu.Content>
 *       </ContextMenu.Root>
 *       <Text variant="caption">{last}</Text>
 *     </Stack>
 *   );
 * }
 * ```
 */
export const ContextMenu = {
  Root: M.Root,
  Trigger: ({ onKeyDown, ...props }: ComponentProps<typeof M.Trigger>) => (
    <M.Trigger
      tabIndex={0}
      role="group"
      aria-haspopup="menu"
      aria-keyshortcuts="Shift+F10 ContextMenu"
      {...props}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || event.target !== event.currentTarget)
          return;
        // macOS browsers do not consistently synthesize contextmenu for Shift+F10.
        if (
          event.key === "ContextMenu" ||
          (event.shiftKey && event.key === "F10")
        ) {
          event.preventDefault();
          const target = event.currentTarget;
          const rect = target.getBoundingClientRect();
          target.dispatchEvent(
            new MouseEvent("contextmenu", {
              bubbles: true,
              cancelable: true,
              clientX: rect.left + 8,
              clientY: rect.top + rect.height / 2,
            }),
          );
        }
      }}
    />
  ),
  Item: DropdownMenu.Item,
  Separator: DropdownMenu.Separator,
  Content: ({ children }: { children: ReactNode }) => (
    <M.Portal role="region" aria-label={useI18n().messages.contextActions}>
      <M.Positioner className={overlay.position} collisionPadding={8}>
        <M.Popup
          className={[overlay.panel, overlay.floating, overlay.menu].join(" ")}
        >
          {children}
        </M.Popup>
      </M.Positioner>
    </M.Portal>
  ),
};

/**
 * A searchable, controlled command dialog. Commands are matched by visible label.
 *
 * @example
 * ```tsx
 * function Example() {
 *   const [open, show] = useState(false);
 *   const [label, set] = useState("Commands");
 *   return (
 *     <>
 *       <Button onClick={(event) => {
 *         // Keep a return target in browsers that do not focus clicked buttons.
 *         event.currentTarget.focus({ preventScroll: true });
 *         show(true);
 *       }}>{label}</Button>
 *       <CommandPalette
 *         open={open}
 *         onOpenChange={show}
 *         commands={["New task", "Settings", "Search"].map((label) => ({
 *           label,
 *           run: () => set(label),
 *         }))}
 *       />
 *     </>
 *   );
 * }
 * ```
 */
export function CommandPalette({
  open,
  onOpenChange,
  commands,
  label: customLabel,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commands: readonly { label: string; run: () => void }[];
  label?: string;
}) {
  const { locale, messages } = useI18n();
  const label = customLabel ?? messages.commands;
  const [query, search] = useState(""),
    [index, select] = useState(0);
  const options = commands.filter((c) =>
    c.label
      .toLocaleLowerCase(locale)
      .includes(query.trim().toLocaleLowerCase(locale)),
  );
  const id = useId(),
    input = useRef<HTMLInputElement>(null);
  const active = Math.min(index, options.length - 1);
  function choose(i: number) {
    if (!options[i]) return;
    onOpenChange(false);
    options[i].run();
  }
  return (
    <D.Root
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(opened) => {
        if (!opened) {
          select(0);
          search("");
        }
      }}
    >
      <Dialog.Content initialFocus={input}>
        <Dialog.Title>{label}</Dialog.Title>
        <div className={css.commands}>
          <Input
            ref={input}
            role="combobox"
            aria-label={messages.findCommand}
            aria-controls={id}
            aria-expanded={options.length > 0}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? id + active : undefined}
            value={query}
            placeholder={messages.commandPlaceholder}
            onChange={(e) => {
              search(e.target.value);
              select(0);
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || !options.length) return;
              if (e.key === "Enter") {
                e.preventDefault();
                choose(active);
              }
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                const next =
                  (active + (e.key === "ArrowDown" ? 1 : -1) + options.length) %
                  options.length;
                select(next);
                document
                  .getElementById(id + next)
                  ?.scrollIntoView?.({ block: "nearest" });
              }
            }}
          />
          <div
            hidden={!options.length}
            id={id}
            role="listbox"
            aria-label={label}
          >
            {options.map((c, i) => (
              <div
                key={c.label}
                role="option"
                aria-selected={i === active}
                id={id + i}
                onPointerMove={() => select(i)}
                onClick={() => choose(i)}
              >
                {c.label}
              </div>
            ))}
          </div>
          <span role="status">
            {!options.length ? messages.noCommands : null}
          </span>
        </div>
      </Dialog.Content>
    </D.Root>
  );
}
/** A column reads its sortable raw value and optionally renders richer content. */
export type Column<Row> = {
  label: string;
  value: (row: Row) => string | number;
  render?: (row: Row) => ReactNode;
};
/**
 * Client-side filtering, column sorting and pagination. The source rows are never mutated.
 *
 * @example
 * ```tsx
 * (
 *     <DataTable
 *       label="Materials"
 *       pageSize={2}
 *       rows={[
 *         { name: "Paper", qty: 8 },
 *         { name: "Ink", qty: 14 },
 *         { name: "Tape", qty: 6 },
 *         { name: "Pens", qty: 21 },
 *       ]}
 *       rowKey={(r) => r.name}
 *       columns={[
 *         { label: "Item", value: (r) => r.name },
 *         { label: "Stock", value: (r) => r.qty },
 *       ]}
 *     />
 *   )
 * ```
 */
export function DataTable<Row>({
  label,
  rows,
  columns,
  rowKey,
  pageSize = 6,
}: {
  label: string;
  rows: readonly Row[];
  columns: readonly Column<Row>[];
  rowKey: (row: Row) => string | number;
  pageSize?: number;
}) {
  const { locale, messages } = useI18n();
  const [query, search] = useState(""),
    [page, go] = useState(1),
    [sort, order] = useState({ index: -1, asc: true });
  // Sort a filtered copy so callers can reuse the original ordering in other views.
  const data = rows.filter((row) =>
    columns.some((c) =>
      String(c.value(row))
        .toLocaleLowerCase(locale)
        .includes(query.toLocaleLowerCase(locale)),
    ),
  );
  const column = columns[sort.index];
  if (column)
    data.sort((a, b) => {
      const x = column.value(a),
        y = column.value(b);
      return (
        (sort.asc ? 1 : -1) *
        (typeof x === "number" && typeof y === "number"
          ? x - y
          : String(x).localeCompare(String(y), locale, { numeric: true }))
      );
    });
  const size = Number.isFinite(pageSize)
      ? Math.max(1, Math.floor(pageSize))
      : 6,
    pages = Math.max(1, Math.ceil(data.length / size)),
    current = Math.min(pages, page);
  return (
    <div className={css.data}>
      <div className={css.filter}>
        <Search size={16} />
        <Input
          aria-label={messages.filter(label)}
          type="search"
          placeholder={messages.filterRows}
          value={query}
          onChange={(e) => {
            search(e.target.value);
            go(1);
          }}
        />
      </div>
      <Table aria-label={label}>
        <thead>
          <tr>
            {columns.map((c, i) => {
              const Icon =
                column === c ? (sort.asc ? ArrowUp : ArrowDown) : ArrowUpDown;
              return (
                <th
                  key={c.label}
                  aria-sort={
                    column === c
                      ? sort.asc
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                >
                  <button
                    type="button"
                    onClick={() => {
                      order({ index: i, asc: i !== sort.index || !sort.asc });
                      go(1);
                    }}
                  >
                    {c.label}
                    <Icon size={14} />
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {data.slice((current - 1) * size, current * size).map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((c) => (
                <td key={c.label}>{c.render ? c.render(row) : c.value(row)}</td>
              ))}
            </tr>
          ))}
          {!data.length && (
            <tr>
              <td colSpan={columns.length}>{messages.noRows}</td>
            </tr>
          )}
        </tbody>
      </Table>
      {pages > 1 && (
        <Pagination
          label={messages.pages(label)}
          pages={pages}
          page={current}
          onPageChange={go}
        />
      )}
    </div>
  );
}
