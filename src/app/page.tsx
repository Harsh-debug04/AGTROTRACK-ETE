
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, Instagram, Linkedin } from 'lucide-react';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useTranslation } from '@/hooks/use-translation';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-sans">
      <div className="container mx-auto px-4">
        <header className="flex justify-between items-center py-6">
          <div className="flex items-center space-x-2">
            <span className="material-icons text-primary text-3xl">grass</span>
            <span className="text-2xl font-bold">AgroTrack</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8 text-subtext-light dark:text-subtext-dark">
            <a className="hover:text-primary" href="#home">
              {t('header.home')}
            </a>
            <a className="hover:text-primary" href="#about">
              {t('header.about')}
            </a>
            <a className="hover:text-primary" href="#services">
              {t('header.services')}
            </a>
            <a className="hoverท:text-primary" href="#faq">
              {t('header.faq')}
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <a href="#contact">
              <button className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-700">
                {t('header.contact')}
              </button>
            </a>
            <LanguageSwitcher />
          </div>
        </header>
        <section id="home" className="relative text-center py-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-background-light dark:bg-background-dark"></div>
            <svg
              className="absolute inset-0 w-full h-full text-gray-200/50 dark:text-gray-800/50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
              stroke="currentColor"
            >
              <path d="M-10 110 C 20 50, 50 130, 110 -10" strokeWidth="2" />
              <path d="M-10 100 C 25 40, 55 120, 110 0" strokeWidth="4" />
              <path d="M-10 90 C 30 30, 60 110, 110 10" strokeWidth="2" />
              <path d="M-10 80 C 35 20, 65 100, 110 20" strokeWidth="3" />
              <path d="M-10 70 C 40 10, 70 90, 110 30" strokeWidth="2" />
              <path d="M-10 60 C 45 0, 75 80, 110 40" strokeWidth="4" />
              <path d="M-10 50 C 50 -10, 80 70, 110 50" strokeWidth="2" />
              <path d="M-10 40 C 55 -20, 85 60, 110 60" strokeWidth="3" />
              <path d="M-10 30 C 60 -30, 90 50, 110 70" strokeWidth="2" />
              <path d="M-10 20 C 65 -40, 95 40, 110 80" strokeWidth="4" />
            </svg>
          </div>
          <div className="relative z-10">
            <h1 className="text-5xl font-bold leading-tight whitespace-pre-line">
              {t('home.hero.title')}
            </h1>
            <p className="text-subtext-light dark:text-subtext-dark mt-4 max-w-2xl mx-auto">
              {t('home.hero.subtitle')}
            </p>
            <div className="mt-8 flex justify-center space-x-4">
              <Link href="/agriwise">
                <Button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700">
                  {t('home.hero.cta.start')}
                </Button>
              </Link>
              <Link href="/explore-apis">
                <button className="text-primary font-semibold">
                  {t('home.hero.cta.explore')}
                </button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-200 dark:border-green-800/50">
          <div className="text-center mb-12 px-4">
            <p className="text-primary font-semibold">{t('home.whyChooseUs.tagline')}</p>
            <h2 className="text-4xl font-bold mt-2">
              {t('home.whyChooseUs.title')}
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark mt-4 max-w-3xl mx-auto">
              {t('home.whyChooseUs.description')}
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 items-start px-4">
            <div className="bg-green-100 dark:bg-green-900/30 p-8 rounded-lg text-center flex flex-col justify-center items-center h-full">
              <div className="flex justify-center mb-4">
                <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-full">
                  <span className="material-icons text-yellow-500 text-3xl">
                    model_training
                  </span>
                </div>
              </div>
              <h3 className="font-semibold text-lg">{t('home.whyChooseUs.cards.expertise.title')}</h3>
              <p className="text-sm text-subtext-light dark:text-subtext-dark mt-2">
                {t('home.whyChooseUs.cards.expertise.description')}
              </p>
            </div>
            <div className="border border-border-light dark:border-border-dark p-6 rounded-lg text-center bg-white dark:bg-gray-900">
              <div className="flex justify-center mb-4">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full">
                  <span className="material-icons text-blue-500 text-3xl">
                    analytics
                  </span>
                </div>
              </div>
              <h3 className="font-semibold text-lg">{t('home.whyChooseUs.cards.precision.title')}</h3>
              <p className="text-sm text-subtext-light dark:text-subtext-dark mt-2">
                {t('home.whyChooseUs.cards.precision.description')}
              </p>
            </div>
            <div className="bg-primary text-white p-6 rounded-lg text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <span className="material-icons text-white text-3xl">
                    psychology_alt
                  </span>
                </div>
              </div>
              <h3 className="font-semibold text-lg">{t('home.whyChooseUs.cards.intelligence.title')}</h3>
              <p className="text-sm mt-2">
                {t('home.whyChooseUs.cards.intelligence.description')}
              </p>
            </div>
            <div className="border border-border-light dark:border-border-dark p-6 rounded-lg text-center bg-white dark:bg-gray-900">
              <div className="flex justify-center mb-4">
                <div className="bg-indigo-100 dark:bg-indigo-900/30 p-3 rounded-full">
                  <span className="material-icons text-indigo-500 text-3xl">
                    biotech
                  </span>
                </div>
              </div>
              <h3 className="font-semibold text-lg">{t('home.whyChooseUs.cards.smartTech.title')}</h3>
              <p className="text-sm text-subtext-light dark:text-subtext-dark mt-2">
                {t('home.whyChooseUs.cards.smartTech.description')}
              </p>
            </div>
          </div>
        </section>
        <section id="services" className="py-16">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold">{t('home.services.tagline')}</p>
            <h2 className="text-4xl font-bold mt-2">
              {t('home.services.title')}
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark mt-4 max-w-2xl mx-auto">
              {t('home.services.description')}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border border-border-light dark:border-border-dark p-8 rounded-lg">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full">
                  <span className="material-icons text-green-500 text-3xl">
                    calendar_today
                  </span>
                </div>
                <h3 className="text-xl font-semibold">{t('home.services.cards.calendar.title')}</h3>
              </div>
              <p className="text-subtext-light dark:text-subtext-dark mb-4">
                {t('home.services.cards.calendar.description')}
              </p>
              <ul className="space-y-2 text-subtext-light dark:text-subtext-dark text-sm">
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2 text-base">
                    check
                  </span>
                  {t('home.services.cards.calendar.feature1')}
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2 text-base">
                    check
                  </span>
                  {t('home.services.cards.calendar.feature2')}
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2 text-base">
                    check
                  </span>
                  {t('home.services.cards.calendar.feature3')}
                </li>
              </ul>
            </div>
            <div className="border border-blue-200 dark:border-blue-900/50 bg-blue-50 dark:bg-blue-900/10 p-8 rounded-lg flex flex-col">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full">
                  <span className="material-icons text-blue-500 text-3xl">
                    api
                  </span>
                </div>
                <h3 className="text-xl font-semibold">{t('home.services.cards.api.title')}</h3>
              </div>
              <p className="text-subtext-light dark:text-subtext-dark mb-4">
                {t('home.services.cards.api.description')}
              </p>
              <ul className="space-y-2 text-subtext-light dark:text-subtext-dark text-sm mb-6 flex-grow">
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2 text-base">
                    check
                  </span>
                  {t('home.services.cards.api.feature1')}
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2 text-base">
                    check
                  </span>
                  {t('home.services.cards.api.feature2')}
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2 text-base">
                    check
                  </span>
                  {t('home.services.cards.api.feature3')}
                </li>
              </ul>
              <Link href="/explore-apis">
                <Button variant="outline" className="w-full sm:w-auto">
                  {t('home.hero.cta.explore')}
                </Button>
              </Link>
            </div>
          </div>
        </section>
        <section id="faq" className="py-16">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold">{t('home.faq.tagline')}</p>
            <h2 className="text-4xl font-bold mt-2">
              {t('home.faq.title')}
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>{t('home.faq.questions.q1.question')}</AccordionTrigger>
                <AccordionContent>
                  {t('home.faq.questions.q1.answer')}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                  {t('home.faq.questions.q2.question')}
                </AccordionTrigger>
                <AccordionContent>
                  {t('home.faq.questions.q2.answer')}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>
                  {t('home.faq.questions.q3.question')}
                </AccordionTrigger>
                <AccordionContent>
                  {t('home.faq.questions.q3.answer')}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
        <section id="contact" className="py-16">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold">{t('home.contact.tagline')}</p>
            <h2 className="text-4xl font-bold mt-2">
              {t('home.contact.title')}
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark mt-4 max-w-2xl mx-auto">
              {t('home.contact.description')}
            </p>
          </div>
          <div className="max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-center gap-8 mb-8 text-center">
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  <a href="mailto:info@agrotrack.org.in" className="hover:underline">info@agrotrack.org.in</a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  <a href="tel:+916201429094" className="hover:underline">+91 62014 29094</a>
                </div>
              </div>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('home.contact.form.name.label')}</Label>
                  <Input id="name" placeholder={t('home.contact.form.name.placeholder')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t('home.contact.form.email.label')}</Label>
                  <Input id="email" type="email" placeholder={t('home.contact.form.email.placeholder')} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">{t('home.contact.form.message.label')}</Label>
                <Textarea id="message" placeholder={t('home.contact.form.message.placeholder')} rows={5} />
              </div>
              <div className="text-center">
                <Button type="submit" className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700">
                  {t('home.contact.form.submit')}
                </Button>
              </div>
            </form>
          </div>
        </section>
      </div>
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center text-sm">
          <p className="text-muted-foreground">{t('footer.copyright', { year: 2025 })}</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 15" width="21" height="15">
                <rect width="21" height="15" fill="#FFF"/>
                <rect width="21" height="5" fill="#F93"/>
                <rect width="21" height="5" y="10" fill="#128807"/>
                <g transform="translate(10.5,7.5)">
                <circle r="2.3" fill="#000080" fillOpacity="0"/>
                <circle r="2" fill="#FFF"/>
                <circle r="0.8" fill="#000080"/>
                <g id="d">
                <g id="c">
                <g id="b">
                <g id="a">
                <path d="M0-2V0H.5" transform="rotate(15)" fill="none" stroke="#000080" strokeWidth="0.2"/>
                </g>
                <use href="#a" transform="scale(-1,1)"/>
                </g>
                <use href="#b" transform="rotate(30)"/>
                </g>
                <use href="#c" transform="rotate(60)"/>
                </g>
                <use href="#d" transform="scale(-1,1)"/>
                </g>
            </svg>
            <a href="https://www.instagram.com/agrotrack8?igsh=NmExa3o3ZjRzNjVq" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://www.linkedin.com/in/agro-track-2b0098384?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
