import { createContext, useContext } from "react";
import russian from "./ru.json";

export const Language = createContext<"en" | "ru">("en");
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
