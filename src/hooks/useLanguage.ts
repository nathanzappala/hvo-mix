import { useCallback } from 'react';
import { Language, t as translate, getLanguageLabel } from '../utils/i18n';

export function useLanguage(
  language: Language,
  onLanguageChange: (lang: Language) => void
) {
  const t = useCallback(
    (path: string) => translate(language, path),
    [language]
  );

  return {
    language,
    setLanguage: onLanguageChange,
    t,
    getLanguageLabel,
  };
}