import type { Metadata } from 'next';
import './globals.css';

const title = 'Yu Heng — Portfolio';
const description = 'Software engineering student at Universiti Sains Malaysia. A collection of projects and things I learn.';
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '');
const siteUrl = rawUrl ? new URL(rawUrl) : undefined;
export const metadata: Metadata = {
  title,
  description,
  metadataBase: siteUrl ?? new URL('http://localhost:3000'),
  ...(siteUrl ? { alternates: { canonical: '/' } } : {}),
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website', title, description, siteName: 'Yu Heng — Portfolio',
    ...(siteUrl ? { url: '/' } : {}),
    images: [{ url: '/og-image.jpg', width: 1440, height: 900, alt: 'Yu Heng portfolio homepage' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
};

// Constant script, no user input: apply the existing preference before first paint.
const themeInit = "try{var t=localStorage.getItem('yh-theme');document.documentElement.dataset.theme=(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}";
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeInit}}/></head><body>{children}</body></html>;
}
