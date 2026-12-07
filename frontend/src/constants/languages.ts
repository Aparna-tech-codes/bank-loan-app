
export type LanguageCode = "en" | "mr";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
}

export const LANGUAGES: LanguageOption[] = [
  {
    code: "en",
    label: "English",
    nativeLabel: "English",
  },
  {
    code: "mr",
    label: "Marathi",
    nativeLabel: "मराठी",
  },
];

export const DEFAULT_LANGUAGE: LanguageCode = "en";
