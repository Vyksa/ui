import { useState } from "react";
import {
  Card,
  DataTable,
  Field,
  Input,
  Stack,
  Text,
  Flex,
  IconButton,
} from "@vyksa/ui";
import { Plus, X } from "lucide-react";
const money = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    cents / 100,
  );
export default function Ledger() {
  const [budget, set] = useState(1800);
  const [rows, update] = useState(
    ["Rent", "Groceries", "Train pass", "Books", "Coffee", "Cinema"].map(
      (item, id) => ({
        item,
        id,
        cents: [85000, 16980, 8000, 4200, 525, 1650][id],
      }),
    ),
  );
  const total = rows.reduce((sum, r) => sum + r.cents, 0);
  const ratio = budget ? Math.min(1, total / (budget * 100)) : 1;
  return (
    <div className="split-app">
      <Stack>
        <div className="balance">
          <span>Available this month</span>
          <strong>{money(budget * 100 - total)}</strong>
          <div
            className="ring-chart"
            style={{
              background:
                "conic-gradient(#f87c45 " + ratio * 100 + "%, #ffffff22 0)",
            }}
          >
            <b>{Math.round(ratio * 100)}%</b>
          </div>
          <Flex justifyContent="space-between">
            <span>Spent</span>
            <b>{money(total)}</b>
          </Flex>
        </div>
        <Field label="Monthly limit · USD">
          <Input
            type="number"
            min={0}
            value={budget || ""}
            onChange={(e) => set(Math.max(0, +e.target.value))}
          />
        </Field>
      </Stack>
      <Card>
        <Stack>
          <Text variant="heading">Expenses</Text>
          <form
            className="line-form"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const item = String(f.get("item")).trim();
              if (!item) return;
              update([
                {
                  id: Date.now(),
                  item,
                  cents: Math.round(Number(f.get("amount")) * 100),
                },
                ...rows,
              ]);
              e.currentTarget.reset();
            }}
          >
            <Input
              name="item"
              aria-label="Expense"
              placeholder="Expense"
              required
            />
            <Input
              name="amount"
              type="number"
              min=".01"
              step=".01"
              aria-label="Amount"
              placeholder="$0.00"
              required
            />
            <IconButton
              type="submit"
              variant="primary"
              aria-label="Add expense"
            >
              <Plus />
            </IconButton>
          </form>
          <DataTable
            label="Expenses"
            rows={rows}
            rowKey={(r) => r.id}
            columns={[
              { label: "Item", value: (r) => r.item },
              {
                label: "Amount",
                value: (r) => r.cents,
                render: (r) => money(r.cents),
              },
              {
                label: "Remove",
                value: (r) => r.id,
                render: (r) => (
                  <IconButton
                    variant="ghost"
                    size="sm"
                    aria-label={"Remove " + r.item}
                    onClick={() => update(rows.filter((x) => x !== r))}
                  >
                    <X />
                  </IconButton>
                ),
              },
            ]}
          />
        </Stack>
      </Card>
    </div>
  );
}
