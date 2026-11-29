import type { Metadata } from 'next';
import ClientEffects from '@/components/ClientEffects';
import './globals.css';

export const metadata: Metadata = {
  title: 'CIGHT-BROWSER',
  description: 'The conversational voice browser for blind and low-vision people.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>
        {children}
        <ClientEffects />
      </body>
    </html>
  );
}
