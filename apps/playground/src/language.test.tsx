import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  Language,
  browserLanguage,
  savedLanguage,
  rememberLanguage,
  exampleSource,
} from "./language";
import { names, Documentation } from "./Catalog";
import russian from "./ru.json";
import descriptions from "./descriptions.ru.json";
import Journal from "./examples/Journal";
import recipes from "./Recipes.tsx?raw";

afterEach(cleanup);

it("provides Russian search names and descriptions for every component", () => {
  for (const name of names) {
    expect(russian[name]).toMatch(/[а-яё]/i);
    expect(descriptions[name]).toMatch(/[а-яё]/i);
  }
});

it("renders translated documentation and standalone code in both languages", () => {
  const view = (language: "en" | "ru") => (
    <Language.Provider value={language}>
      <Documentation name="Button" />
    </Language.Provider>
  );
  const { rerender } = render(view("ru"));
  screen.getByText("Сохранить изменения");
  expect(
    screen.getByText(/export function ButtonExample1/).textContent,
  ).toContain("Сохранить изменения");
  fireEvent.click(screen.getByRole("tab", { name: "API" }));
  screen.getByText(descriptions.Button);
  rerender(view("en"));
  screen.getByText(/Primary action/);
});

it("removes playground translation helpers from copied recipes and apps", () => {
  const apps = import.meta.glob<string>("./examples/*.tsx", {
    query: "?raw",
    import: "default",
    eager: true,
  });
  for (const code of [recipes, ...Object.values(apps)]) {
    for (const ru of [true, false]) {
      expect(exampleSource(code, ru)).not.toMatch(
        /useText|\bt\(|\.\.\/language/,
      );
    }
  }
});

it("switches journal samples while keeping the visitor's edits intact", () => {
  localStorage.removeItem("vyksa.journal");
  const journal = (language: "en" | "ru") => (
    <Language.Provider value={language}>
      <Journal />
    </Language.Provider>
  );
  const { rerender } = render(journal("en"));
  rerender(journal("ru"));
  screen.getByDisplayValue(/Долгая прогулка/);
  fireEvent.change(screen.getByLabelText("Запись"), {
    target: { value: "My text" },
  });
  rerender(journal("en"));
  screen.getByDisplayValue("My text");
  localStorage.removeItem("vyksa.journal");
});

it("uses the first supported browser language and falls back to English", () => {
  expect(browserLanguage(["ru-RU", "en"])).toBe("ru");
  expect(browserLanguage(["de", "RU"])).toBe("ru");
  expect(browserLanguage(["en-GB", "ru"])).toBe("en");
  expect(browserLanguage(["ja", "fr-CA"])).toBe("en");
  expect(browserLanguage([])).toBe("en");
});

it("distinguishes manual selections from the old automatic English default", () => {
  try {
    expect(savedLanguage()).toBeNull();
    localStorage.setItem("vyksaLanguage", "en");
    expect(savedLanguage()).toBeNull();
    localStorage.setItem("vyksaLanguage", "ru");
    expect(savedLanguage()).toBe("ru");
    rememberLanguage("en");
    expect(savedLanguage()).toBe("en");
    rememberLanguage("ru");
    expect(savedLanguage()).toBe("ru");
  } finally {
    localStorage.removeItem("vyksaLanguage");
    localStorage.removeItem("vyksa.languagePreference");
  }
});
