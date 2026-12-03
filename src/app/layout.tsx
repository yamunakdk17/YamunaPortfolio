import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SITE } from '@/features/site/config';
import './globals.css';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import ReduxProvider from '@/lib/redux/Provider';

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: `${SITE.name} | ${SITE.role}`,
  description: SITE.description,
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

/* Runs before first paint so the saved theme and gradient are present before the page renders. */
const bootScript = `document.documentElement.classList.add('js');try{var r=document.documentElement,c=JSON.parse(localStorage.getItem('portfolio-config')||'null'),l=c&&c.look||{},t=localStorage.getItem('theme')||l.theme;if(t!=='light'&&t!=='dark')t='dark';r.setAttribute('data-theme',t);[['--g1',l.g1],['--g2',l.g2]].forEach(function(x){if(typeof x[1]==='string'&&/^#[0-9a-fA-F]{6}$/.test(x[1]))r.style.setProperty(x[0],x[1])})}catch(e){document.documentElement.setAttribute('data-theme','dark')}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- same Google Fonts request as the original site */}
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400..800&family=Outfit:wght@300..600&family=Yellowtail&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <noscript>
          <p style={{ padding: '120px 24px', textAlign: 'center' }}>
            This portfolio needs JavaScript to display its content.
          </p>
        </noscript>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
