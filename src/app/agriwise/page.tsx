'use client';

import { CropForm } from '@/components/agriwise/crop-form';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from '@/components/language-switcher';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';

export default function AgriwisePage() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-2">
              <span className="material-icons text-primary text-3xl">grass</span>
              <span className="text-2xl font-bold">AgroTrack</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <Link className="hover:text-primary" href="/#home">
                {t('header.home')}
              </Link>
              <Link className="hover:text-primary" href="/#about">
                {t('header.about')}
              </Link>
              <Link className="hover:text-primary" href="/#services">
                {t('header.services')}
              </Link>
              <Link className="hover:text-primary" href="/#faq">
                {t('header.faq')}
              </Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/#contact">
                <button className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-700">
                  {t('header.contact')}
                </button>
              </Link>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t('agriwise.title')}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {t('agriwise.description')}
            </p>
          </div>
          <CropForm />
        </div>
      </main>
    </div>
  );
}
