import { useState } from "react";
import {
  Button,
  Card,
  Dialog,
  DropdownMenu,
  Popover,
  Switch,
  Toast,
  Input,
} from "@vyksa/ui";
import {
  Pencil,
  SlidersHorizontal,
  ArrowDownAZ,
  CalendarDays,
  ChevronDown,
  Check,
  Save,
} from "lucide-react";
import { Usage } from "./ControlPreview";

type Overlay = "Dialog" | "Popover" | "DropdownMenu" | "Toast";
const examples = {
  Dialog:
    "<Dialog.Root>\n  <Dialog.Trigger render={<Button>Open</Button>} />\n  <Dialog.Content>\n    <Dialog.Title>Changes saved</Dialog.Title>\n    <Dialog.Description>Your list is up to date.</Dialog.Description>\n    <Dialog.Close render={<Button>Done</Button>} />\n  </Dialog.Content>\n</Dialog.Root>",
  Popover:
    "<Popover.Root>\n  <Popover.Trigger render={<Button>Reminders</Button>} />\n  <Popover.Content>\n    <Popover.Title>Notifications</Popover.Title>\n    <Switch>Daily reminders</Switch>\n  </Popover.Content>\n</Popover.Root>",
  DropdownMenu:
    '<DropdownMenu.Root>\n  <DropdownMenu.Trigger render={<Button>Sort</Button>} />\n  <DropdownMenu.Content>\n    <DropdownMenu.Item onClick={() => setSort("date")}>Due date</DropdownMenu.Item>\n    <DropdownMenu.Item onClick={() => setSort("title")}>Title</DropdownMenu.Item>\n  </DropdownMenu.Content>\n</DropdownMenu.Root>',
  Toast:
    'function Notify() {\n  const { add } = Toast.useManager()\n  return <Button onClick={() => add({ title: "Changes saved" })}>Notify</Button>\n}\n\n<Toast.Provider><Notify /></Toast.Provider>',
};
function Notify({ lasting }: { lasting: boolean }) {
  const { add } = Toast.useManager();
  return (
    <Button
      onClick={() =>
        add({
          title: "Changes saved",
          description: "Your list is up to date.",
          timeout: lasting ? 0 : 4500,
        })
      }
    >
      <Save />
      Show toast
    </Button>
  );
}
export function OverlayPreview({
  name,
  inline = false,
}: {
  name: Overlay;
  inline?: boolean;
}) {
  const [alternate, set] = useState(false);
  const [open, show] = useState(false);
  const [title, rename] = useState("Personal");
  const [draft, edit] = useState(title);
  const [sort, order] = useState("Due date");
  const [daily, remind] = useState(true);
  const [weekly, summary] = useState(false);
  const preview =
    name === "Dialog" ? (
      <Dialog.Root
        open={open}
        onOpenChange={(v) => {
          edit(title);
          show(v);
        }}
      >
        <Dialog.Trigger
          render={
            <Button>
              <Pencil />
              Rename list
            </Button>
          }
        />
        <Dialog.Content>
          <Dialog.Title>Rename list</Dialog.Title>
          <Dialog.Description>
            Give this sample list a new name.
          </Dialog.Description>
          <form
            className="rename"
            onSubmit={(e) => {
              e.preventDefault();
              if (draft.trim()) {
                rename(draft.trim());
                show(false);
              }
            }}
          >
            <Input
              aria-label="List name"
              maxLength={32}
              value={draft}
              onChange={(e) => edit(e.target.value)}
            />
            <div className="row">
              <Dialog.Close
                render={<Button variant="secondary">Cancel</Button>}
              />
              <Button type="submit" disabled={!draft.trim()}>
                Save
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Root>
    ) : name === "Popover" ? (
      <Popover.Root>
        <Popover.Trigger
          render={
            <Button variant="secondary">
              <SlidersHorizontal />
              Reminders
            </Button>
          }
        />
        <Popover.Content side={alternate ? "top" : "bottom"}>
          <Popover.Title>Notifications</Popover.Title>
          <div className="overlay-options">
            <Switch
              className="setting"
              checked={daily}
              onCheckedChange={remind}
            >
              Daily reminders
            </Switch>
            <Switch
              className="setting"
              checked={weekly}
              onCheckedChange={summary}
            >
              Weekly summary
            </Switch>
          </div>
        </Popover.Content>
      </Popover.Root>
    ) : name === "DropdownMenu" ? (
      <DropdownMenu.Root>
        <DropdownMenu.Trigger
          render={
            <Button variant="secondary">
              Sort by
              <ChevronDown />
            </Button>
          }
        />
        <DropdownMenu.Content align={alternate ? "end" : "start"}>
          {Object.entries({ "Due date": CalendarDays, Title: ArrowDownAZ }).map(
            ([label, Icon]) => (
              <DropdownMenu.Item key={label} onClick={() => order(label)}>
                <Icon />
                {label}
                {sort === label && <Check style={{ marginLeft: "auto" }} />}
              </DropdownMenu.Item>
            ),
          )}
          <DropdownMenu.Separator />
          <DropdownMenu.Item onClick={() => order("Manual")}>
            Manual order
            {sort === "Manual" && <Check style={{ marginLeft: "auto" }} />}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    ) : (
      <Toast.Provider>
        <Notify lasting={alternate} />
      </Toast.Provider>
    );
  const control = (
    <div className="overlay-example">
      {preview}
      {name === "Dialog" || name === "DropdownMenu" ? (
        <span aria-live="polite">{name === "Dialog" ? title : sort}</span>
      ) : null}
    </div>
  );
  if (inline) return control;
  return (
    <>
      <Card className="workbench">
        <div className="stage">{control}</div>
        <div className="adjustments">
          {name === "Dialog" ? (
            <Button
              variant="secondary"
              onClick={() => rename("Personal")}
              disabled={title === "Personal"}
            >
              Reset name
            </Button>
          ) : (
            <Switch
              className="setting"
              checked={alternate}
              onCheckedChange={set}
            >
              {name === "Popover"
                ? "Prefer above"
                : name === "DropdownMenu"
                  ? "Align to end"
                  : "Keep new toasts open"}
            </Switch>
          )}
        </div>
      </Card>
      <Usage code={examples[name]} />
    </>
  );
}
