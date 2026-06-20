'use client';

import { useLanguage } from '@/context/language-context';
import { cn } from '@/lib/utils';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-1 rounded-full bg-muted p-1">
      <button
        onClick={() => setLanguage('en')}
        className={cn(
          'rounded-full px-3 py-1 text-sm font-medium transition-colors',
          language === 'en'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:bg-background/50'
        )}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('hi')}
        className={cn(
          'rounded-full px-3 py-1 text-sm font-medium transition-colors',
          language === 'hi'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:bg-background/50'
        )}
      >
        HI
      </button>
    </div>
  );
}
