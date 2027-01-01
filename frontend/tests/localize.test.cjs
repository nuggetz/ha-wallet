const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { after, test } = require("node:test");

const output = mkdtempSync(join(tmpdir(), "ha-wallet-localize-"));
after(() => rmSync(output, { recursive: true, force: true }));
execFileSync(process.execPath, [
  require.resolve("typescript/bin/tsc"),
  "--target", "ES2021",
  "--module", "commonjs",
  "--strict",
  "--esModuleInterop",
  "--resolveJsonModule",
  "--outDir", output,
  join(__dirname, "../src/core/localize.ts"),
], { stdio: "inherit" });

const en = require(join(output, "translations/en.json"));
const pl = require(join(output, "translations/pl.json"));
const catalogs = { en: { ...en }, pl: { ...pl } };

function placeholders(message) {
  assert.equal(typeof message, "string");
  assert.ok(message.trim());
  return (message.match(/\{\w+\}/g) ?? []).sort();
}

test("EN and PL cover the same keys, placeholders and locale-specific plural forms", () => {
  assert.deepEqual(Object.keys(catalogs.en).sort(), Object.keys(catalogs.pl).sort());

  for (const [key, englishMessage] of Object.entries(catalogs.en)) {
    const englishPlural = typeof englishMessage === "object";
    const expected = placeholders(englishPlural ? englishMessage.other : englishMessage);

    for (const [language, catalog] of Object.entries(catalogs)) {
      const message = catalog[key];
      assert.equal(typeof message === "object", englishPlural, `${language}: ${key}`);
      if (englishPlural) {
        const { pluralCategories } = new Intl.PluralRules(language).resolvedOptions();
        assert.deepEqual(Object.keys(message).sort(), pluralCategories.sort(), `${language}: ${key}`);
      }
      const forms = englishPlural ? Object.values(message) : [message];
      for (const form of forms) {
        assert.deepEqual(placeholders(form), expected, `${language}: ${key}`);
      }
    }
  }
});

test("service messages keep a single placeholder for the inline code element", () => {
  for (const catalog of Object.values(catalogs)) {
    for (const key of ["trend.backfill", "import_history.unavailable"]) {
      assert.deepEqual(placeholders(catalog[key]), ["{service}"], key);
    }
  }
});

// Keep plural and intentionally incomplete messages in test fixtures.
en["test.english_only"] = "English fallback for {account}";
en["test.reordered"] = "{amount} paid to {account}";
pl["test.reordered"] = "{account} otrzymało {amount}";
en["test.count"] = { one: "{count} category", other: "{count} categories" };
pl["test.count"] = {
  one: "{count} kategoria",
  few: "{count} kategorie",
  many: "{count} kategorii",
  other: "{count} kategorii (ułamek)",
};
en["test.partial_count"] = en["test.count"];
pl["test.partial_count"] = { few: "{count} kategorie" };

const { localize } = require(join(output, "core/localize.js"));
const polish = { locale: { language: "pl" } };
const english = { locale: { language: "en" } };

test("prefers the primary HA locale and recognizes regional language codes", () => {
  for (const language of ["pl", "pl-PL", "PL_pl"]) {
    assert.equal(localize({ locale: { language }, language: "en" }, "spending.title"), "Wydatki");
  }
  assert.equal(localize({ locale: { language: "en-GB" }, language: "pl" }, "spending.title"), "Spending");
});

test("uses the legacy HA language when the primary locale has no language", () => {
  for (const locale of [undefined, {}, { language: "" }, { language: " " }]) {
    assert.equal(localize({ locale, language: "pl" }, "spending.title"), "Wydatki");
  }
});

test("uses English without HA or with an unsupported active language", () => {
  assert.equal(localize(undefined, "spending.title"), "Spending");
  assert.equal(localize({}, "spending.title"), "Spending");
  assert.equal(localize({ locale: { language: "de-DE" }, language: "pl" }, "spending.title"), "Spending");
});

test("falls back to the English message and interpolates its parameters", () => {
  assert.equal(
    localize(polish, "test.english_only", { account: "Konto A" }),
    "English fallback for Konto A",
  );
});

test("substitutes formatted text in the language's order without expanding inserted tokens", () => {
  const account = "<Konto $& {amount}>";
  const amount = "1\u00a0234,50\u00a0zł";
  assert.equal(localize(polish, "test.reordered", { account, amount }), `${account} otrzymało ${amount}`);
  assert.equal(localize(english, "test.reordered", { account, amount }), `${amount} paid to ${account}`);
  assert.equal(localize(polish, "spending.typical", { amount }), `Typowe wydatki: ${amount}`);
});

test("selects the Polish and English forms for whole and fractional counts", () => {
  const polishForms = [
    [1, "1 kategoria"],
    [2, "2 kategorie"],
    [5, "5 kategorii"],
    [12, "12 kategorii"],
    [21, "21 kategorii"],
    [22, "22 kategorie"],
    [1.5, "1.5 kategorii (ułamek)"],
  ];
  for (const [count, expected] of polishForms) {
    assert.equal(localize(polish, "test.count", { count }), expected);
  }
  assert.equal(localize(english, "test.count", { count: 1 }), "1 category");
  assert.equal(localize(english, "test.count", { count: 2 }), "2 categories");
});

test("selects an English form when a Polish plural form is missing", () => {
  assert.equal(localize(polish, "test.partial_count", { count: 1 }), "1 category");
  assert.equal(localize(polish, "test.partial_count", { count: 2 }), "2 kategorie");
  assert.equal(localize(polish, "test.partial_count", { count: 5 }), "5 categories");
});

test("renders the live spending counter in the correct language and form", () => {
  const key = "spending_by_categories.more";
  assert.equal(localize(english, key, { count: 1 }), "+ 1 more category");
  assert.equal(localize(english, key, { count: 5 }), "+ 5 more categories");
  assert.equal(localize(polish, key, { count: 1 }), "+ 1 kategoria");
  assert.equal(localize(polish, key, { count: 2 }), "+ 2 kategorie");
  assert.equal(localize(polish, key, { count: 21 }), "+ 21 kategorii");
});
