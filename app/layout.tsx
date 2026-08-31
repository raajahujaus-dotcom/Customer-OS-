import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({ variable: '--font-dm-sans', subsets: ['latin'] });
const playfair = Playfair_Display({ variable: '--font-playfair', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'Customer Growth Intelligence OS',
  description: 'Evidence-backed customer growth intelligence for trusted advisors.',
  openGraph: {
    title: 'Customer Growth Intelligence OS',
    description: 'Evidence-backed intelligence. Human-led growth.',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Customer Growth Intelligence OS' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Customer Growth Intelligence OS',
    description: 'Evidence-backed intelligence. Human-led growth.',
    images: ['/og.jpg'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${dmSans.variable} ${playfair.variable}`}>{children}</body></html>;
}
