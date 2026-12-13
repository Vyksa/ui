import { useText } from "../language";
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

export default function Ledger() {
  const t = useText();
  const money = (cents: number) =>
    new Intl.NumberFormat(t("en-US"), {
      style: "currency",
      currency: "USD",
    }).format(cents / 100);
  const [budget, set] = useState(1800);
  const samples = [
    t("Rent"),
    t("Groceries"),
    t("Train pass"),
    t("Books"),
    t("Coffee"),
    t("Cinema"),
  ];
  const [rows, update] = useState(
    samples.map((item, id) => ({
      item,
      id,
      cents: [85000, 16980, 8000, 4200, 525, 1650][id],
    })),
  );
  const total = rows.reduce((sum, r) => sum + r.cents, 0);
  const ratio = budget ? Math.min(1, total / (budget * 100)) : 1;
  return (
    <div className="split-app">
      <Stack>
        <div className="balance">
          <span>{t("Available this month")}</span>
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
            <span>{t("Spent")}</span>
            <b>{money(total)}</b>
          </Flex>
        </div>
        <Field label={t("Monthly limit · USD")}>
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
          <Text variant="heading">{t("Expenses")}</Text>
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
              aria-label={t("Expense")}
              placeholder={t("Expense")}
              required
            />
            <Input
              name="amount"
              type="number"
              min=".01"
              step=".01"
              aria-label={t("Amount")}
              placeholder="$0.00"
              required
            />
            <IconButton
              type="submit"
              variant="primary"
              aria-label={t("Add expense")}
            >
              <Plus />
            </IconButton>
          </form>
          <DataTable
            label={t("Expenses")}
            rows={rows}
            rowKey={(r) => r.id}
            columns={[
              { label: t("Item"), value: (r) => samples[r.id] ?? r.item },
              {
                label: t("Amount"),
                value: (r) => r.cents,
                render: (r) => money(r.cents),
              },
              {
                label: t("Remove"),
                value: (r) => r.id,
                render: (r) => (
                  <IconButton
                    variant="ghost"
                    size="sm"
                    aria-label={t("Remove ") + (samples[r.id] ?? r.item)}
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
