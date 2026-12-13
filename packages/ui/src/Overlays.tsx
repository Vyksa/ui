import { useI18n } from "./I18n.js";
import type { ReactNode, ComponentProps } from "react";
import { Dialog as D } from "@base-ui/react/dialog";
import { Popover as P } from "@base-ui/react/popover";
import { Menu as M } from "@base-ui/react/menu";
import { Toast as T } from "@base-ui/react/toast";
import { X } from "lucide-react";
import css from "./Overlays.module.css";

type ContentProps = { children: ReactNode; className?: string };
type FloatingProps = ContentProps & {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
};
const cx = (...names: (string | undefined)[]) =>
  names.filter(Boolean).join(" ");

function DialogContent({
  children,
  className,
  ...props
}: ContentProps &
  Pick<D.Popup.Props, "initialFocus" | "finalFocus" | "aria-label">) {
  return (
    <D.Portal>
      <D.Backdrop className={css.shade} />
      <D.Popup {...props} className={cx(css.panel, css.dialog, className)}>
        {children}
      </D.Popup>
    </D.Portal>
  );
}
/**
 * Modal surface with focus containment. Compose Root, Trigger, Content, Title and Close.
 *
 * @example
 * ```tsx
 * (
 *     <Dialog.Root>
 *       <Dialog.Trigger render={<Button>Settings</Button>} />
 *       <Dialog.Content>
 *         <Stack>
 *           <Dialog.Title>Settings</Dialog.Title>
 *           <Checkbox>Sync calendar</Checkbox>
 *           <Dialog.Close render={<Button>Done</Button>} />
 *         </Stack>
 *       </Dialog.Content>
 *     </Dialog.Root>
 *   )
 * ```
 */
export const Dialog = {
  Root: D.Root,
  Trigger: D.Trigger,
  Content: DialogContent,
  Close: D.Close,
  Title: ({ className, ...props }: ComponentProps<"h2">) => (
    <D.Title {...props} className={cx(css.title, className)} />
  ),
  Description: ({ className, ...props }: ComponentProps<"p">) => (
    <D.Description {...props} className={cx(css.description, className)} />
  ),
};

function PopoverContent({
  children,
  className,
  side = "bottom",
  align = "center",
  ...props
}: FloatingProps &
  Pick<P.Popup.Props, "initialFocus" | "finalFocus" | "aria-label">) {
  return (
    <P.Portal>
      <P.Positioner
        className={css.position}
        side={side}
        align={align}
        sideOffset={8}
        collisionPadding={12}
      >
        <P.Popup
          {...props}
          className={cx(css.panel, css.floating, css.popover, className)}
        >
          {children}
        </P.Popup>
      </P.Positioner>
    </P.Portal>
  );
}
/**
 * Nonmodal anchored content. Supply a Title or aria-label on Content.
 *
 * @example
 * ```tsx
 * (
 *     <Popover.Root>
 *       <Popover.Trigger render={<Button>Settings</Button>} />
 *       <Popover.Content side="bottom">
 *         <Stack>
 *           <Popover.Title>Settings</Popover.Title>
 *           <Checkbox>Sync calendar</Checkbox>
 *           <Popover.Close render={<Button>Done</Button>} />
 *         </Stack>
 *       </Popover.Content>
 *     </Popover.Root>
 *   )
 * ```
 */
export const Popover = {
  Root: P.Root,
  Trigger: P.Trigger,
  Content: PopoverContent,
  Close: P.Close,
  Title: ({ className, ...props }: ComponentProps<"h2">) => (
    <P.Title {...props} className={cx(css.title, className)} />
  ),
  Description: ({ className, ...props }: ComponentProps<"p">) => (
    <P.Description {...props} className={cx(css.description, className)} />
  ),
};

function MenuContent({
  children,
  className,
  side = "bottom",
  align = "start",
}: FloatingProps) {
  const { messages } = useI18n();
  return (
    <M.Portal role="region" aria-label={messages.menuActions}>
      <M.Positioner
        className={css.position}
        side={side}
        align={align}
        sideOffset={7}
        collisionPadding={10}
      >
        <M.Popup className={cx(css.panel, css.floating, css.menu, className)}>
          {children}
        </M.Popup>
      </M.Positioner>
    </M.Portal>
  );
}
function Item({
  className,
  tone,
  ...props
}: Omit<M.Item.Props, "className"> & {
  className?: string;
  tone?: "default" | "danger";
}) {
  return (
    <M.Item
      {...props}
      className={cx(
        css.item,
        tone === "danger" ? css.danger : undefined,
        className,
      )}
    />
  );
}
/**
 * Keyboard-navigable action list. Item onClick runs the action and closes the menu by default.
 *
 * @example
 * ```tsx
 * function Example() {
 *   const [last, set] = useState("Choose an action");
 *   return (
 *     <Stack>
 *       <DropdownMenu.Root>
 *         <DropdownMenu.Trigger render={<Button>Options</Button>} />
 *         <DropdownMenu.Content>
 *           <DropdownMenu.Item onClick={() => set("Copied")}>
 *             Copy
 *           </DropdownMenu.Item>
 *           <DropdownMenu.Separator />
 *           <DropdownMenu.Item onClick={() => set("Open")}>
 *             Open
 *           </DropdownMenu.Item>
 *         </DropdownMenu.Content>
 *       </DropdownMenu.Root>
 *       <Text variant="caption">{last}</Text>
 *     </Stack>
 *   );
 * }
 * ```
 */
export const DropdownMenu = {
  Root: M.Root,
  Trigger: M.Trigger,
  Content: MenuContent,
  Item,
  Separator: () => <M.Separator className={css.separator} />,
};

function ToastStack({ label }: { label: string }) {
  const { messages } = useI18n();
  const { toasts, close } = T.useToastManager();
  return (
    <T.Portal>
      <T.Viewport aria-label={label} className={css.viewport}>
        {toasts.map((t) => (
          <T.Root
            key={t.id}
            toast={t}
            aria-hidden={false}
            swipeDirection="right"
            className={cx(css.panel, css.toast)}
          >
            <T.Content className={css.message}>
              <T.Title className={css.toastTitle} />
              <T.Description className={css.description} />
            </T.Content>
            {t.actionProps && (
              <T.Action className={css.action} onClick={() => close(t.id)} />
            )}
            <T.Close
              aria-hidden={false}
              aria-label={messages.dismiss}
              className={css.dismiss}
            >
              <X size={16} />
            </T.Close>
          </T.Root>
        ))}
      </T.Viewport>
    </T.Portal>
  );
}
function Provider({
  children,
  label: customLabel,
  ...props
}: T.Provider.Props & { label?: string }) {
  const { messages } = useI18n();
  const label = customLabel ?? messages.notifications;
  return (
    <T.Provider {...props}>
      {children}
      <ToastStack label={label} />
    </T.Provider>
  );
}
/**
 * Wrap an area in Provider and call useManager in a descendant to add or close notifications.
 *
 * @example
 * ```tsx
 * function Example() {
 *   function Trigger() {
 *     const { add } = Toast.useManager();
 *     return <Button onClick={() => add({ title: "Saved" })}>Show toast</Button>;
 *   }
 *   return (
 *     <Toast.Provider label="Notifications 1">
 *       <Trigger />
 *     </Toast.Provider>
 *   );
 * }
 * ```
 */
export const Toast = { Provider, useManager: T.useToastManager };
