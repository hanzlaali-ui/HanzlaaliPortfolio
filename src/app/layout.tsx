import type { Metadata } from 'next';
import { RootLayoutContent } from './layout-client';
import { SITE_METADATA } from '@/lib/constants';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  authors: [{ name: SITE_METADATA.author }],
  keywords: [
    'graphic design',
    'branding',
    'UI/UX',
    'social media design',
    'portfolio',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hanzlaali.com',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <RootLayoutContent>{children}</RootLayoutContent>
      </body>
    </html>
  );
}
