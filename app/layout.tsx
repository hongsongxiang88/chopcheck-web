import { GoogleAnalytics } from '@next/third-parties/google'
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

// 1. Fraunces - 改为本地加载
const fraunces = localFont({
  src: './fonts/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf',
  variable: '--font-fraunces',
  display: 'swap',
  weight: '400 600', // 可变字体支持字重范围
});

// 2. IBM Plex Sans - 改为本地加载
const plexSans = localFont({
  src: './fonts/IBMPlexSans-VariableFont_wdth,wght.ttf',
  variable: '--font-plex-sans',
  display: 'swap',
  weight: '400 600',
});

// 3. JetBrains Mono (已经改好的)
const plexMono = localFont({
  src: './fonts/JetBrainsMono-VariableFont_wght.ttf',
  variable: '--font-plex-mono',
  display: 'swap',
  weight: '400 600',
});

export const metadata: Metadata = {
  title: 'ChopCheck — Supplier Verification',
  description: 'Verify the company before you wire the deposit.',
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
      </body>
      {/* 👇 加入 Google Analytics 组件，并填入你的衡量 ID */}
      <GoogleAnalytics gaId="G-EGXLC5YMJ9" />
    </html>
  );
}