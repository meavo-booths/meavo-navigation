import assert from "node:assert/strict";
import test from "node:test";
import { formatNavLabel, formatNotificationTime, MEAVO_NAV_LABELS, resolveNavLabels } from "../dist/server.js";

const { en, bg } = MEAVO_NAV_LABELS;

test("English stays the default, word for word what the header showed before", () => {
  assert.deepEqual(resolveNavLabels(), en);
  assert.deepEqual(resolveNavLabels(undefined, {}), en);
  assert.equal(en.signOut, "Sign out");
  assert.equal(en.account, "Account");
  assert.equal(en.openProfile, "Open profile on Gateway");
  assert.equal(en.openMenu, "Open menu");
  assert.equal(en.notifications, "Notifications");
  assert.equal(en.allCaughtUp, "You're all caught up.");
  assert.equal(formatNavLabel(en.notificationsUnread, { count: 3 }), "Notifications (3 unread)");
  assert.equal(formatNavLabel(en.appearanceCurrent, { choice: "system" }), "Appearance: system");
});

test("an unknown locale falls back to English instead of breaking the header", () => {
  for (const locale of ["de", "", null, "toString", "__proto__"]) assert.deepEqual(resolveNavLabels(locale), en);
});

test("Bulgarian has every label, translated, with the same placeholders", () => {
  assert.deepEqual(Object.keys(bg).sort(), Object.keys(en).sort());
  for (const key of Object.keys(en)) {
    assert.equal(typeof bg[key], "string", key);
    assert.notEqual(bg[key].trim(), "", key);
    assert.deepEqual(bg[key].match(/\{\w+\}/g), en[key].match(/\{\w+\}/g), key);
    if (key !== "dateLocale") assert.match(bg[key], /[А-Яа-я]/, `${key} is not Bulgarian`);
  }
  assert.equal(resolveNavLabels("bg").signOut, "Изход");
});

test("overrides replace single labels of the chosen locale and ignore blanks and unknown keys", () => {
  const labels = resolveNavLabels("bg", { signOut: "Излез", account: " ", notifications: undefined, nope: "x" });
  assert.equal(labels.signOut, "Излез");
  assert.equal(labels.account, bg.account);
  assert.equal(labels.notifications, bg.notifications);
  assert.equal("nope" in labels, false);
  assert.equal(MEAVO_NAV_LABELS.bg.signOut, "Изход", "built-in set is not mutated");
});

test("placeholders are filled, and unknown ones are left as they are", () => {
  assert.equal(formatNavLabel("{count} of {total}", { count: 2 }), "2 of {total}");
});

test("notification times read in the labels' language", () => {
  const now = Date.parse("2026-12-08T12:00:00.000Z");
  const ago = (ms) => new Date(now - ms).toISOString();
  assert.equal(formatNotificationTime(ago(20_000), en, now), "just now");
  assert.equal(formatNotificationTime(ago(5 * 60_000), en, now), "5m ago");
  assert.equal(formatNotificationTime(ago(3 * 3_600_000), en, now), "3h ago");
  assert.equal(formatNotificationTime(ago(2 * 86_400_000), en, now), "2d ago");
  assert.equal(formatNotificationTime(ago(20_000), bg, now), "току-що");
  assert.equal(formatNotificationTime(ago(5 * 60_000), bg, now), "преди 5 мин.");
  assert.equal(formatNotificationTime(ago(3 * 3_600_000), bg, now), "преди 3 ч.");
  assert.equal(formatNotificationTime(ago(2 * 86_400_000), bg, now), "преди 2 дн.");
  const old = "2026-11-01T12:00:00.000Z";
  assert.equal(formatNotificationTime(old, en, now), new Date(old).toLocaleDateString("en-GB", { day: "numeric", month: "short" }));
  assert.equal(formatNotificationTime(old, bg, now), new Date(old).toLocaleDateString("bg-BG", { day: "numeric", month: "short" }));
  assert.doesNotMatch(formatNotificationTime(old, bg, now), /Nov/);
});
