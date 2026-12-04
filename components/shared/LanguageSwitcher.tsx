"use client";

import { Globe } from "lucide-react";
import { useT } from "@/components/providers/LanguageProvider";
import { isAvailable, LANGUAGES } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ themeColor, className }: { themeColor: string; className?: string }) {
    const { lang, setLang, t } = useT();

    return (
        <div className={cn("flex items-center justify-between gap-3 px-4 py-2.5", className)}>
            <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{t("Language")}</span>
            </div>
            <div className="flex items-center gap-0.5 rounded-full bg-slate-100 dark:bg-slate-800 p-0.5">
                {LANGUAGES.map((option) => {
                    const available = isAvailable(option.code);
                    const selected = lang === option.code;
                    return (
                        <button
                            key={option.code}
                            type="button"
                            disabled={!available}
                            onClick={() => setLang(option.code)}
                            aria-pressed={selected}
                            title={available ? option.name : `${option.name} (pending native-speaker translation)`}
                            className={cn(
                                "rounded-full px-2.5 py-1 text-[10px] font-black transition-colors",
                                selected ? "text-white" : "text-slate-500 dark:text-slate-300",
                                !available && "opacity-40 cursor-not-allowed"
                            )}
                            style={selected ? { backgroundColor: themeColor } : undefined}
                        >
                            {option.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
