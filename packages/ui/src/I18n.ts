import { useLocale } from "react-aria-components";

const en = {
  choose: "Choose an option",
  showOptions: "Show options",
  search: "Search…",
  noResults: "No results",
  contextActions: "Context actions",
  commands: "Commands",
  findCommand: "Find command",
  commandPlaceholder: "Find a command",
  noCommands: "No matching commands",
  filterRows: "Filter rows",
  noRows: "No matching rows",
  tooltip: "Tooltip",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  scrollableTable: "Scrollable table",
  loading: "Loading",
  breadcrumbs: "Breadcrumbs",
  pagination: "Pagination",
  previousPage: "Previous page",
  nextPage: "Next page",
  menuActions: "Menu actions",
  dismiss: "Dismiss notification",
  notifications: "Notifications",
  filter: (label: string) => `Filter ${label}`,
  pages: (label: string) => `${label} pages`,
  suggestions: (label: string) => `${label} suggestions`,
};

const ru: typeof en = {
  choose: "Выберите вариант",
  showOptions: "Показать варианты",
  search: "Поиск…",
  noResults: "Ничего не найдено",
  contextActions: "Действия контекстного меню",
  commands: "Команды",
  findCommand: "Поиск команды",
  commandPlaceholder: "Найти команду",
  noCommands: "Команды не найдены",
  filterRows: "Фильтр строк",
  noRows: "Подходящих строк нет",
  tooltip: "Подсказка",
  previousMonth: "Предыдущий месяц",
  nextMonth: "Следующий месяц",
  scrollableTable: "Таблица с прокруткой",
  loading: "Загрузка",
  breadcrumbs: "Навигационная цепочка",
  pagination: "Навигация по страницам",
  previousPage: "Предыдущая страница",
  nextPage: "Следующая страница",
  menuActions: "Действия меню",
  dismiss: "Закрыть уведомление",
  notifications: "Уведомления",
  filter: (label: string) => `Фильтр «${label}»`,
  pages: (label: string) => `Страницы «${label}»`,
  suggestions: (label: string) => `Варианты для поля «${label}»`,
};

export function useI18n() {
  const { locale } = useLocale();
  return { locale, messages: /^ru(-|$)/i.test(locale) ? ru : en };
}
