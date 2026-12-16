import type { Metadata } from 'next';
import LenisProvider from '@/components/layout/LenisProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { SITE_CONFIG } from '@/lib/constants';
import { SOCIAL_LINKS } from '@/lib/data/socials';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const metadataBase = siteUrl ? new URL(siteUrl) : undefined;

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: {
    default: SITE_CONFIG.name,
    template: '%s | Codeware',
  },
  applicationName: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  keywords: [
    'Codeware Coding Club',
    'YCCE',
    'coding club',
    'technical learning',
    'student coding community',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    ...(metadataBase ? { images: [{ url: SITE_CONFIG.logo, alt: 'Codeware Coding Club logo' }] } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  sameAs: SOCIAL_LINKS.map((social) => social.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      style={{ colorScheme: 'dark' }}
    >
      <body className="font-sora antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>
          <Header />
          <div className="min-h-screen">{children}</div>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}

