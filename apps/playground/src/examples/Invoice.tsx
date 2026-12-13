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
  const [rows, set] = useState([
    { id: 1, title: "Design workshop", price: "420" },
    { id: 2, title: "Visual identity", price: "1200" },
  ]);
  return (
    <section className="invoice">
      <Stack gap={24}>
        <Flex justifyContent="space-between" alignItems="center">
          <Text variant="number">Invoice 024</Text>
          <IconButton aria-label="Print invoice" onClick={() => window.print()}>
            <Printer />
          </IconButton>
        </Flex>
        <Grid columns="repeat(auto-fit,minmax(min(190px,100%),1fr))">
          <Field label="Bill to">
            <Input aria-label="Bill to" defaultValue="Studio Nori" />
          </Field>
          <DatePicker label="Due" defaultValue="2027-01-21" />
        </Grid>
        <Separator />
        {rows.map((r, i) => (
          <div className="line-form" key={r.id}>
            <Input
              aria-label={"Service " + (i + 1)}
              value={r.title}
              onChange={(e) =>
                set(
                  rows.map((x) =>
                    x === r ? { ...x, title: e.target.value } : x,
                  ),
                )
              }
            />
            <Input
              aria-label={"Price " + (i + 1)}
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
              aria-label={"Remove line " + (i + 1)}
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
          Add line
        </Button>
        <Separator />
        <Flex justifyContent="space-between" alignItems="center">
          <strong>Total USD</strong>
          <Text variant="number">
            $
            {(
              rows.reduce((n, r) => n + Math.round(Number(r.price) * 100), 0) /
              100
            ).toFixed(2)}
          </Text>
        </Flex>
      </Stack>
    </section>
  );
}
