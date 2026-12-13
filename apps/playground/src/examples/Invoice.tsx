import { useText } from "../language";
import { useState } from "react";
import {
  Button,
  Grid,
  IconButton,
  Stack,
  Flex,
  Text,
  Field,
  Input,
  DatePicker,
  Separator,
} from "@vyksa/ui";
import { X, Plus, Printer } from "lucide-react";
export default function Invoice() {
  const t = useText();
  const services = [t("Design workshop"), t("Visual identity")];
  const [rows, set] = useState<
    Array<{ id: number; title?: string; price: string }>
  >([
    { id: 1, price: "420" },
    { id: 2, price: "1200" },
  ]);
  return (
    <section className="invoice">
      <Stack gap={24}>
        <Flex justifyContent="space-between" alignItems="center">
          <Text variant="number">{t("Invoice 024")}</Text>
          <IconButton
            aria-label={t("Print invoice")}
            onClick={() => window.print()}
          >
            <Printer />
          </IconButton>
        </Flex>
        <Grid columns="repeat(auto-fit,minmax(min(190px,100%),1fr))">
          <Field label={t("Bill to")}>
            <Input aria-label={t("Bill to")} defaultValue={t("Studio Nori")} />
          </Field>
          <DatePicker label={t("Due")} defaultValue="2027-01-21" />
        </Grid>
        <Separator />
        {rows.map((r, i) => (
          <div className="line-form" key={r.id}>
            <Input
              aria-label={t("Service ") + (i + 1)}
              value={r.title ?? services[r.id - 1]}
              onChange={(e) =>
                set(
                  rows.map((x) =>
                    x === r ? { ...x, title: e.target.value } : x,
                  ),
                )
              }
            />
            <Input
              aria-label={t("Price ") + (i + 1)}
              type="number"
              step=".01"
              min="0"
              value={r.price}
              onChange={(e) =>
                set(
                  rows.map((x) =>
                    x === r ? { ...x, price: e.target.value } : x,
                  ),
                )
              }
            />
            <IconButton
              aria-label={t("Remove line ") + (i + 1)}
              variant="ghost"
              onClick={() => set(rows.filter((x) => x !== r))}
            >
              <X />
            </IconButton>
          </div>
        ))}
        <Button
          variant="secondary"
          onClick={() =>
            set([...rows, { id: Date.now(), title: "", price: "0" }])
          }
        >
          <Plus />
          {t("Add line")}
        </Button>
        <Separator />
        <Flex justifyContent="space-between" alignItems="center">
          <strong>{t("Total USD")}</strong>
          <Text variant="number">
            {(
              rows.reduce((n, r) => n + Math.round(Number(r.price) * 100), 0) /
              100
            ).toLocaleString(t("en-US"), {
              style: "currency",
              currency: "USD",
            })}
          </Text>
        </Flex>
      </Stack>
    </section>
  );
}
