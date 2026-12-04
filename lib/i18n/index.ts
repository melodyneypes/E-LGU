import type { Dictionary, TranslationKey } from "./dictionaries/en";
import { tl } from "./dictionaries/tl";
import { pag } from "./dictionaries/pag";

export type Language = "en" | "tl" | "pag";

export const LANGUAGE_STORAGE_KEY = "elgu-lang";

const dictionaries: Record<Language, Dictionary> = { en: {}, tl, pag };

export const LANGUAGES: { code: Language; label: string; name: string }[] = [
    { code: "en", label: "EN", name: "English" },
    { code: "tl", label: "TL", name: "Tagalog" },
    { code: "pag", label: "PAG", name: "Pangasinan" },
];

export function isAvailable(lang: Language): boolean {
    return lang === "en" || Object.values(dictionaries[lang]).some(Boolean);
}

export function isLanguage(value: unknown): value is Language {
    return value === "en" || value === "tl" || value === "pag";
}

// Anything without a translation falls back to the English text.
export function translate(lang: Language, text: string): string {
    return dictionaries[lang][text as TranslationKey] || text;
}
