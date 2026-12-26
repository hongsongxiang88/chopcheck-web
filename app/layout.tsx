import { GoogleAnalytics } from '@next/third-parties/google';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import WhatsAppButton from '@/components/WhatsAppButton'; // 🔥 引入悬浮按钮组件

// 1. Fraunces - 改为本地加载
const fraunces = localFont({
  src: './fonts/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf',
  variable: '--font-fraunces',
  display: 'swap',
  weight: '400 600',
});

// 2. IBM Plex Sans - 改为本地加载
const plexSans = localFont({
  src: './fonts/IBMPlexSans-VariableFont_wdth,wght.ttf',
  variable: '--font-plex-sans',
  display: 'swap',
  weight: '400 600',
});

// 3. JetBrains Mono
const plexMono = localFont({
  src: './fonts/JetBrainsMono-VariableFont_wght.ttf',
  variable: '--font-plex-mono',
  display: 'swap',
  weight: '400 600',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.duediligences.org'),
  title: 'ChopCheck — Supplier Verification',
  description: 'Verify the company before you wire the deposit.',
  alternates: {
    canonical: 'https://www.duediligences.org/',
    languages: {
      en: 'https://www.duediligences.org/',
      de: 'https://www.duediligences.org/de',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="bg-ink font-sans text-foreground">
        {children}
        {/* 🔥 全局悬浮 WhatsApp 按钮 */}
        <WhatsAppButton />
      </body>
      <GoogleAnalytics gaId="G-EGXLC5YMJ9" />
    </html>
  );
}