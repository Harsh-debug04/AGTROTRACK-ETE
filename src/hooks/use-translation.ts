
'use client';

import { useLanguage } from '@/context/language-context';

type Path<T> = T extends object ? { [K in keyof T]: `${Exclude<K, symbol>}${Path<T[K]> extends never ? '' : `.${Path<T[K]>}`}` }[keyof T] : never;

export function useTranslation() {
  const { language, translations } = useLanguage();

  const t = (key: Path<typeof translations>, defaultText?: string | Record<string, any>, options?: Record<string, any>): string => {
    let text: any = key.split('.').reduce((obj: any, k) => obj?.[k], translations);

    if (typeof defaultText === 'object' && defaultText !== null) {
      options = defaultText;
      defaultText = undefined;
    }
    
    if (!text) {
      text = defaultText || key;
    }

    if (options && typeof text === 'string') {
      return Object.entries(options).reduce((acc, [k, v]) => {
        return acc.replace(new RegExp(`{{${k}}}`, 'g'), String(v));
      }, text);
    }
    
    return text;
  };

  return { t, language };
}
