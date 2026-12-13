import type { ReactNode } from "react";
import { I18nProvider as AriaProvider } from "react-aria-components";

/**
 * Set the locale for nested controls. English and Russian include built-in translations.
 *
 * @example
 * ```tsx
 * <I18nProvider locale="ru-RU">
 *   <DatePicker label="Дата" />
 * </I18nProvider>
 * ```
 */
export function I18nProvider({
  locale,
  children,
}: {
  locale: string;
  children: ReactNode;
}) {
  return <AriaProvider locale={locale}>{children}</AriaProvider>;
}
