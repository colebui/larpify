import type { Metadata, Viewport } from 'next';
import './globals.css';

const description =
  'Larpify turns any photo into a Live Photo that moves, so it looks like you were really there. Coming soon to iPhone.';

export const metadata: Metadata = {
  title: 'Larpify · Turn photos into Live Photos',
  description,
  openGraph: { title: 'Larpify', description, type: 'website' },
  twitter: { card: 'summary', title: 'Larpify', description },
  referrer: 'strict-origin-when-cross-origin',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0e0d13',
  colorScheme: 'dark',
};

// GitHub Pages cannot send response headers, so the policy is set here.
// Nothing is loaded from other sites: no fonts, analytics, trackers or forms.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

const base = process.env.PAGES_BASE_PATH || '';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="Content-Security-Policy" content={csp} />
        <link rel="icon" href={`${base}/icon.svg`} type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
