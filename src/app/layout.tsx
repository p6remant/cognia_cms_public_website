import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Cormorant_Garamond, Inter, Noto_Sans_Devanagari } from 'next/font/google';
import { AppLink, buildCssVarsStyle } from '@/components/ui';
import { getDefaultTemplate } from '@/lib/template-service';
import { cn } from '@/lib/utils';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600'],
  variable: '--font-devanagari',
  display: 'swap',
});

const defaultTemplate = getDefaultTemplate();
const rootTitle =
  defaultTemplate.puckData.root.props?.title ??
  'Law Chambers & Legal Research | Advocates & Legal Consultants — Kathmandu';
const rootDescription =
  defaultTemplate.puckData.root.props?.description ?? defaultTemplate.description;

export const metadata: Metadata = {
  title: rootTitle,
  description: rootDescription,
  openGraph: {
    title: rootTitle,
    description: rootDescription,
    type: 'website',
    locale: 'en_NP',
    siteName: 'Law Chambers & Legal Research',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { classes, vars } = defaultTemplate.themeStyles;

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${notoDevanagari.variable}`}
    >
      <body style={buildCssVarsStyle(vars)} className={cn(classes.body)}>
        <AppLink href="#main-content" className={cn(classes.skipLink)}>
          Skip to main content
        </AppLink>
        {children}
      </body>
    </html>
  );
}
