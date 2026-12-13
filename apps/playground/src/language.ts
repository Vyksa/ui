import { createContext, useContext } from "react";
import russian from "./ru.json";

export type Language = "en" | "ru";
export const Language = createContext<Language>("en");

export function browserLanguage(preferences: readonly string[]): Language {
  for (const tag of preferences) {
    const language = tag.split("-")[0].toLowerCase();
    if (language === "ru" || language === "en") return language;
  }
  return "en";
}

const preferenceKey = "vyksa.languagePreference";

export function savedLanguage(): Language | null {
  const saved = localStorage.getItem(preferenceKey);
  if (saved === "en" || saved === "ru") return saved;
  // The old playground automatically saved English. Only Russian required a click.
  return localStorage.getItem("vyksaLanguage") === "ru" ? "ru" : null;
}

export function rememberLanguage(language: Language) {
  localStorage.setItem(preferenceKey, language);
}

export function useRussian() {
  return useContext(Language) === "ru";
}

function translate(key: string) {
  return Object.hasOwn(russian, key)
    ? russian[key as keyof typeof russian]
    : key;
}
const english = (key: string) => key;
export function useText() {
  return useRussian() ? translate : english;
}

// Inline translated literals in the standalone TSX shown in the code panels.
export function exampleSource(code: string, ru: boolean) {
  const text = ru ? translate : english;
  return code
    .replace(/^import .* from "\.\.?\/language";\n/m, "")
    .replace(/^ +const t = useText\(\);\n/gm, "")
    .replace(/\bt\(\s*("(?:[^"\\]|\\.)*")\s*,?\s*\)/g, (_, key) =>
      JSON.stringify(text(JSON.parse(key))),
    );
}
