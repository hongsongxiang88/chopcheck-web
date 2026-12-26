import type { Metadata } from 'next';
import { HomeView } from '@/app/page';
import HtmlLang from '@/components/HtmlLang';

export const metadata: Metadata = {
  title: 'ChopCheck — China-Lieferanten prüfen',
  description:
    'Prüfen Sie chinesische Unternehmen und Lieferanten, bevor Sie die Anzahlung überweisen.',
  alternates: {
    canonical: 'https://www.duediligences.org/de',
    languages: {
      en: 'https://www.duediligences.org/',
      de: 'https://www.duediligences.org/de',
    },
  },
};

export default function GermanHomePage() {
  return (
    <>
      <HtmlLang lang="de" />
      <HomeView locale="de" />
    </>
  );
}