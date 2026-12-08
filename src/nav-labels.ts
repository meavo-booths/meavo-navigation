/** Languages with a built-in set of navigation labels. */
export type MeavoNavLocale = "en" | "bg";

/**
 * Every piece of UI text the shared header shows. `{count}` and `{choice}`
 * are filled in by the components. Plain strings only, so a server layout
 * can pass overrides to the client components.
 */
export interface MeavoNavLabels {
  /** Sign-out button. */
  signOut: string;
  /** Shown in place of the user's name when there is neither a name nor an email. */
  account: string;
  /** Accessible name of the avatar link to the Gateway profile. */
  openProfile: string;
  /** Accessible names of the mobile menu button. */
  openMenu: string;
  closeMenu: string;
  /** Accessible names of the desktop and mobile link lists. */
  mainNavigation: string;
  mobileNavigation: string;
  /** Tool switcher button when no tool is current. */
  tools: string;
  /** Marks the current tool in the tool switcher. */
  currentTool: string;
  /** Notification bell. */
  notifications: string;
  /** Bell's accessible name with unread notifications; `{count}` is the number. */
  notificationsUnread: string;
  markAllRead: string;
  allCaughtUp: string;
  /** Notification times. `{count}` is the number of minutes, hours or days. */
  justNow: string;
  minutesAgo: string;
  hoursAgo: string;
  daysAgo: string;
  /** BCP 47 locale for dates older than a week, e.g. "en-GB". */
  dateLocale: string;
  /** Appearance selector. `appearanceCurrent` names the trigger; `{choice}` is the current choice. */
  appearance: string;
  appearanceCurrent: string;
  light: string;
  dark: string;
  system: string;
  systemFollowsDevice: string;
  choiceRemembered: string;
  choiceNotSaved: string;
}

const en: MeavoNavLabels = {
  signOut: "Sign out",
  account: "Account",
  openProfile: "Open profile on Gateway",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNavigation: "Main",
  mobileNavigation: "Mobile",
  tools: "Tools",
  currentTool: "Current",
  notifications: "Notifications",
  notificationsUnread: "Notifications ({count} unread)",
  markAllRead: "Mark all read",
  allCaughtUp: "You're all caught up.",
  justNow: "just now",
  minutesAgo: "{count}m ago",
  hoursAgo: "{count}h ago",
  daysAgo: "{count}d ago",
  dateLocale: "en-GB",
  appearance: "Appearance",
  appearanceCurrent: "Appearance: {choice}",
  light: "Light",
  dark: "Dark",
  system: "System",
  systemFollowsDevice: "System follows your device.",
  choiceRemembered: "Your choice is remembered in this browser.",
  choiceNotSaved: "Not saved in this browser. Applied for this page only.",
};

const bg: MeavoNavLabels = {
  signOut: "Изход",
  account: "Профил",
  openProfile: "Отвори профила в Gateway",
  openMenu: "Отвори менюто",
  closeMenu: "Затвори менюто",
  mainNavigation: "Основна навигация",
  mobileNavigation: "Мобилна навигация",
  tools: "Инструменти",
  currentTool: "Текущ",
  notifications: "Известия",
  notificationsUnread: "Известия ({count} непрочетени)",
  markAllRead: "Отбележи като прочетени",
  allCaughtUp: "Нямате нови известия.",
  justNow: "току-що",
  minutesAgo: "преди {count} мин.",
  hoursAgo: "преди {count} ч.",
  daysAgo: "преди {count} дн.",
  dateLocale: "bg-BG",
  appearance: "Изглед",
  appearanceCurrent: "Изглед: {choice}",
  light: "Светъл",
  dark: "Тъмен",
  system: "Системен",
  systemFollowsDevice: "Системният следва устройството ви.",
  choiceRemembered: "Изборът ви се помни в този браузър.",
  choiceNotSaved: "Не е запазено в този браузър. Важи само за тази страница.",
};

/** Built-in label sets. English is the default for every component. */
export const MEAVO_NAV_LABELS: Readonly<Record<MeavoNavLocale, Readonly<MeavoNavLabels>>> = { en, bg };

/**
 * The labels a component shows: the built-in set for `locale` (English when
 * missing or unknown), with any non-empty string in `overrides` on top.
 */
export function resolveNavLabels(
  locale?: MeavoNavLocale | null,
  overrides?: Partial<MeavoNavLabels> | null,
): MeavoNavLabels {
  const base = (locale && Object.hasOwn(MEAVO_NAV_LABELS, locale) ? MEAVO_NAV_LABELS[locale] : en) as MeavoNavLabels;
  if (!overrides) return { ...base };
  const result = { ...base };
  for (const key of Object.keys(base) as (keyof MeavoNavLabels)[]) {
    const value = overrides[key];
    if (typeof value === "string" && value.trim() !== "") result[key] = value;
  }
  return result;
}

/** Fills `{name}` placeholders in a label. */
export function formatNavLabel(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : match,
  );
}

/** "just now", "5m ago", … in the labels' language; a short date after a week. */
export function formatNotificationTime(iso: string, labels: MeavoNavLabels, now: number = Date.now()): string {
  const minutes = Math.floor((now - new Date(iso).getTime()) / 60_000);
  if (minutes < 1) return labels.justNow;
  if (minutes < 60) return formatNavLabel(labels.minutesAgo, { count: minutes });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return formatNavLabel(labels.hoursAgo, { count: hours });
  const days = Math.floor(hours / 24);
  if (days < 7) return formatNavLabel(labels.daysAgo, { count: days });
  return new Date(iso).toLocaleDateString(labels.dateLocale, { day: "numeric", month: "short" });
}
