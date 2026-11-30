import type { Metadata } from 'next';
import Header from '@/components/Header';
import { SITE } from '@/lib/config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  alternates: { canonical: '/' },
  openGraph: { title: SITE.title, description: 'Models are easy. Systems are the work.', type: 'website', siteName: SITE.name },
  twitter: { card: 'summary_large_image' },
};
const themeInit = "try{var w=localStorage.getItem('portfolio-world');if(['atelier','grand-line','shinobi','hunter'].includes(w))document.documentElement.dataset.world=w;else document.documentElement.dataset.world='atelier'}catch(e){document.documentElement.dataset.world='atelier'}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Sans:wght@400..600&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer>© {new Date().getFullYear()} {SITE.name}. Built by hand, powered by the GitHub API. <span className="footer-recruiter"> · <a href="#about">Recruiter view</a></span></footer>
      </body>
    </html>
  );
}
