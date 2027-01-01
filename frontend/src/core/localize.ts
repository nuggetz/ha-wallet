import en from "../translations/en.json";
import pl from "../translations/pl.json";

export interface LocalizationContext {
  locale?: { language?: string };
  language?: string;
}

export type TranslationKey = keyof typeof en;
export type TranslationParams = Readonly<Record<string, string | number>>;

type Language = "en" | "pl";
type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>>;
type Message = string | PluralForms;
type EnglishMessage = string | (PluralForms & { other: string });

const english: Record<TranslationKey, EnglishMessage> = en;
const polish: Partial<Record<TranslationKey, Message>> = pl;

const pluralRules = {
  en: new Intl.PluralRules("en"),
  pl: new Intl.PluralRules("pl"),
};

function getLanguage(hass?: LocalizationContext): Language {
  const requested = hass?.locale?.language?.trim() || hass?.language?.trim() || "en";
  const base = requested.toLowerCase().split(/[-_]/, 1)[0];
  return base === "pl" ? "pl" : "en";
}

function selectMessage(
  message: Message | undefined,
  language: Language,
  count?: number,
): string | undefined {
  if (typeof message === "string" || message === undefined) return message;
  const form = count === undefined ? "other" : pluralRules[language].select(count);
  return message[form];
}

export function localize(
  hass: LocalizationContext | undefined,
  key: TranslationKey,
  params: TranslationParams = {},
): string {
  const language = getLanguage(hass);
  const count = typeof params.count === "number" ? params.count : undefined;
  const fallback = english[key];
  const translated = language === "pl" ? selectMessage(polish[key], language, count) : undefined;
  const template = translated ?? selectMessage(fallback, "en", count) ??
    (typeof fallback === "string" ? fallback : fallback.other);

  return template.replace(/\{(\w+)\}/g, (token, name: string) =>
    Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : token,
  );
}
