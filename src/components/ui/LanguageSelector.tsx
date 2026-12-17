import { Languages } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { isLanguage, languages } from "@/i18n/translations";

export default function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <label className="inline-flex items-center gap-2 rounded-lg border border-pos-border bg-pos-card px-2.5 py-1.5 text-pos-muted">
      <Languages size={16} aria-hidden="true" />
      <span className="sr-only">{t("language")}</span>
      <select
        aria-label={t("selectLanguage")}
        value={language}
        onChange={(event) => {
          if (isLanguage(event.target.value)) {
            setLanguage(event.target.value);
          }
        }}
        className="max-w-36 bg-transparent text-xs text-pos-text outline-none"
      >
        {languages.map(({ code, name }) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
