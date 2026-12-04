// English is the source of truth. The key is the English text itself.
export const en = [
    "Home",
    "About",
    "Services",
    "Updates",
    "Careers",
    "Citizens Charter",
    "Emergency",
    "My Profile",
    "My Applications",
    "My Appointments",
    "My Reports",
    "Log out",
    "Log In",
    "Dark Mode",
    "Light Mode",
    "Jurisdiction",
    "Select Jurisdiction",
    "All Barangays",
    "Municipality",
    "Smart Municipality",
    "Navigation",
    "Welcome Back",
    "Authenticated",
    "Language",
] as const;

export type TranslationKey = (typeof en)[number];
export type Dictionary = Partial<Record<TranslationKey, string>>;
