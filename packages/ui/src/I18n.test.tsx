import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Calendar,
  Combobox,
  DataTable,
  I18nProvider,
  Slider,
  Spinner,
} from "./index";

afterEach(cleanup);

it("switches built-in labels and preserves overrides and nested locales", () => {
  const view = (locale: string) => (
    <I18nProvider locale={locale}>
      <Spinner />
      <Spinner label="Обновление" />
      <I18nProvider locale="en-US">
        <Combobox label="City" items={[]} />
      </I18nProvider>
    </I18nProvider>
  );
  const { rerender } = render(view("ru"));
  screen.getByRole("status", { name: "Загрузка" });
  screen.getByRole("status", { name: "Обновление" });
  screen.getByPlaceholderText("Search…");
  rerender(view("fr-FR"));
  screen.getByRole("status", { name: "Loading" });
});

it("localizes calendar navigation, month names and slider numbers", () => {
  render(
    <I18nProvider locale="ru-RU">
      <Calendar label="Дата" defaultValue="2027-02-05" />
      <Slider label="Вес" step={0.1} defaultValue={2.5} unit=" кг" />
    </I18nProvider>,
  );
  screen.getByRole("button", { name: /Следующий месяц/i });
  screen.getByRole("heading", { name: /феврал/i });
  expect(screen.getByRole("slider").getAttribute("aria-valuetext")).toBe(
    "2,5 кг",
  );
});

it("translates portalled combobox results", async () => {
  const user = userEvent.setup();
  render(
    <I18nProvider locale="ru">
      <Combobox label="Город" items={["Выкса"]} />
    </I18nProvider>,
  );
  screen.getByLabelText("Показать варианты");
  await user.type(screen.getByPlaceholderText("Поиск…"), "Москва");
  await screen.findByText("Ничего не найдено");
});

it("uses the supplied table name in Russian filter and pagination labels", async () => {
  const user = userEvent.setup();
  render(
    <I18nProvider locale="ru-RU">
      <DataTable
        label="Города"
        rows={["Выкса", "Омск"]}
        columns={[{ label: "Город", value: (city) => city }]}
        rowKey={(city) => city}
        pageSize={1}
      />
    </I18nProvider>,
  );
  screen.getByRole("navigation", { name: "Страницы «Города»" });
  screen.getByLabelText("Следующая страница");
  await user.type(screen.getByLabelText("Фильтр «Города»"), "Москва");
  screen.getByText("Подходящих строк нет");
});
