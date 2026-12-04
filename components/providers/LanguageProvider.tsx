"use client";

import * as React from "react";
import { isAvailable, isLanguage, translate, LANGUAGE_STORAGE_KEY, type Language } from "@/lib/i18n";

interface LanguageContextType {
    lang: Language;
    setLang: (lang: Language) => void;
    t: (text: string) => string;
}

const LanguageContext = React.createContext<LanguageContextType>({
    lang: "en",
    setLang: () => {},
    t: (text) => text,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLangState] = React.useState<Language>("en");

    // Read the saved choice after mount so server and client first render match.
    React.useEffect(() => {
        try {
            const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
            if (isLanguage(saved) && isAvailable(saved)) setLangState(saved);
        } catch {}
    }, []);

    React.useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const setLang = React.useCallback((next: Language) => {
        setLangState(next);
        try {
            localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
        } catch {}
    }, []);

    const value = React.useMemo(
        () => ({ lang, setLang, t: (text: string) => translate(lang, text) }),
        [lang, setLang]
    );

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useT() {
    return React.useContext(LanguageContext);
}
