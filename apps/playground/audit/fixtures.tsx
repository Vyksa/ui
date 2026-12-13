import { Trash2 } from "lucide-react";
import { createRoot } from "react-dom/client";
import * as recipes from "../src/Recipes";
import * as ui from "@vyksa/ui";
import "@vyksa/ui/styles.css";

// States outside the three public recipes. Keep the fixture out of the shipped playground.
function Notification() {
  const { add } = ui.Toast.useManager();
  return (
    <ui.Button
      onClick={() =>
        add({
          title: "Upload failed",
          priority: "high",
          actionProps: { children: "Retry", onClick: () => {} },
        })
      }
    >
      Notify
    </ui.Button>
  );
}
function Boundaries() {
  const choices = [{ label: "Only", value: "only" }];
  return (
    <>
      <article>
        <ui.Button disabled>Disabled</ui.Button>
        <ui.IconButton disabled aria-label="Remove">
          <Trash2 aria-hidden />
        </ui.IconButton>
        <ui.Toggle disabled pressed>
          Locked
        </ui.Toggle>
        <ui.Input disabled aria-label="Locked name" />
        <ui.Textarea disabled aria-label="Locked notes" />
        <ui.Switch disabled>Off</ui.Switch>
        <ui.Checkbox disabled defaultChecked>
          Selected
        </ui.Checkbox>
        <ui.Checkbox readOnly defaultChecked>
          Read only
        </ui.Checkbox>
        <ui.Slider disabled label="Locked range" />
        <ui.RadioGroup label="Inactive" disabled items={choices} />
        <ui.SegmentedControl label="Locked mode" disabled items={choices} />
        <ui.Select label="No available choices" items={[]} />
        <ui.Combobox disabled label="Locked city" items={[]} />
        <ui.FileUpload label="Attachment" disabled />
        <ui.ColorPicker disabled label="Locked color" />
        <ui.Calendar label="Disabled calendar" disabled />
        <ui.TimePicker label="Disabled time" disabled />
        <ui.DateRangePicker label="Disabled range" disabled />
        <ui.Tabs
          label="Partially disabled"
          items={[
            { value: "a", label: "One", content: "Active" },
            { value: "b", label: "Two", content: "Inactive", disabled: true },
            { value: "c", label: "Three", content: "Available" },
          ]}
        />
        <ui.Toast.Provider timeout={0} limit={2}>
          <Notification />
        </ui.Toast.Provider>
        <ui.Progress label="Starting" value={0} />
        <ui.Progress label="Complete" value={100} />
        <ui.Avatar name="Missing image" src="data:image/png;base64,AA==" />
        <ui.Avatar
          name="Available image"
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"
        />
        <ui.Badge>Neutral</ui.Badge>
        <ui.Alert title="Check status" tone="accent" />
        <ui.Table aria-label="Overflow">
          <tbody>
            <tr>
              <td style={{ minWidth: 650 }}>Wide content</td>
            </tr>
          </tbody>
        </ui.Table>
        <ui.DataTable
          label="Empty"
          rows={[]}
          columns={[{ label: "Name", value: String }]}
          rowKey={String}
        />
      </article>
      <article>
        <form>
          <ui.DatePicker required label="Required day" />
          <ui.DateRangePicker required label="Required range" />
          <ui.TimePicker required label="Required time" />
          <ui.Button type="submit">Submit</ui.Button>
        </form>
      </article>
    </>
  );
}
const root = createRoot(document.querySelector("main")!);
function render() {
  const name = location.hash.slice(1);
  root.render(
    <div key={name}>
      <h1>{name}</h1>
      <button id="before">Before</button>
      {name === "VoiceOver" ? (
        <article>
          <recipes.DialogExample1 />
          <recipes.DrawerExample2 />
          <recipes.CommandPaletteExample1 />
          <recipes.DropdownMenuExample1 />
          <recipes.PopoverExample3 />
          <recipes.ContextMenuExample1 />
          <recipes.ComboboxExample1 />
        </article>
      ) : name === "Boundaries" ? (
        <Boundaries />
      ) : (
        [1, 2, 3].map((i) => {
          const Example =
            recipes[(name + "Example" + i) as keyof typeof recipes];
          return (
            <article key={i}>
              <Example />
            </article>
          );
        })
      )}
      <button id="after">After</button>
    </div>,
  );
}
addEventListener("hashchange", render);
render();
