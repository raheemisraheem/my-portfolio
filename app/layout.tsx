import type {Metadata} from 'next';
import {Manrope, Fraunces} from 'next/font/google';
import './globals.css';

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const serif = Fraunces({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const title = 'Abdul Raheem — Full-Stack Developer';
const description =
  'Full-stack developer in Hyderabad, India. Selected work including SmartStock, client catalogue work, e-commerce, and multi-agent experiments.';

export const metadata: Metadata = {
  metadataBase: new URL('https://abdulcodes.vercel.app'),
  title,
  description,
  applicationName: 'Abdul Raheem Portfolio',
  authors: [{name: 'Abdul Raheem', url: 'https://abdulcodes.vercel.app'}],
  keywords: [
    'Abdul Raheem',
    'Full-Stack Developer',
    'Hyderabad',
    'React',
    'Next.js',
    'Node.js',
    'SmartStock',
  ],
  alternates: {canonical: '/'},
  openGraph: {
    title,
    description,
    url: 'https://abdulcodes.vercel.app',
    siteName: 'Abdul Raheem',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/portrait.webp',
        width: 1200,
        height: 1600,
        alt: 'Abdul Raheem standing in a snowy forest',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    creator: '@raheemisraheem',
    images: ['/portrait.webp'],
  },
  robots: {index: true, follow: true},
};

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
