import React from "react";

import { useLanguage } from "../../context/LanguageContext";
import { Select } from "../ui/select";

const options = [
  { value: "am", label: "Amharic (አማርኛ)" },
  { value: "om", label: "Afaan Oromo" },
  { value: "so", label: "Somali (Soomaali)" },
  { value: "ti", label: "Tigrinya" },
  { value: "en", label: "English" },
] as const;

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <label className="flex items-center gap-2">
      <span className="text-xs font-medium text-muted-foreground">Language</span>
      <Select
        className="h-9 w-[160px]"
        value={language}
        onChange={(e) => setLanguage(e.target.value as typeof options[number]["value"])}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
    </label>
  );
};
