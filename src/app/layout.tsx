import type { Metadata, Viewport } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import type { ReactNode } from 'react';
import { hero, site } from '@/content';
import './globals.css';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });
const playfair = Playfair_Display({ style: 'italic', subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: site.title,
  description: hero.intro,
  openGraph: { title: site.title, description: hero.intro, type: 'website' },
};

export const viewport: Viewport = { themeColor: '#131413' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="bg-surface-container-lowest font-sans text-body text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container">
        {children}
      </body>
    </html>
  );
}
