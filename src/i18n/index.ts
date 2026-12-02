/**
 * Locale config. pt-BR is the default and lives at the site root; the other
 * languages live under their own prefix (`/en/`, `/es/`).
 */

export const languages = {
  pt: { code: "pt-BR", og: "pt_BR", label: "Português", short: "PT", prefix: "" },
  en: { code: "en-US", og: "en_US", label: "English", short: "EN", prefix: "en" },
  es: { code: "es-ES", og: "es_ES", label: "Español", short: "ES", prefix: "es" },
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "pt";
export const langs = Object.keys(languages) as Lang[];

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Reads the language from the URL prefix (`/portfolio/en/...` → `en`). */
export function getLang(url: URL): Lang {
  const [first] = url.pathname.slice(base.length).split("/").filter(Boolean);
  return langs.find((l) => l !== defaultLang && languages[l].prefix === first) ?? defaultLang;
}

/** Home URL for a language, e.g. `/portfolio/` or `/portfolio/en/`. */
export function homePath(lang: Lang): string {
  const prefix = languages[lang].prefix;
  return `${base}/${prefix ? `${prefix}/` : ""}`;
}

export { useTranslations } from "./ui";
