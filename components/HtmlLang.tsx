'use client';

import { useEffect } from 'react';

export default function HtmlLang({ lang }: { lang: 'en' | 'de' }) {
  useEffect(() => {
    const prev = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = prev || 'en';
    };
  }, [lang]);

  return null;
}