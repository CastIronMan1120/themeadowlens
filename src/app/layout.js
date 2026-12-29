import { Analytics } from '@vercel/analytics/react';
import Script from 'next/script';
import "./globals.css";

const GA_MEASUREMENT_ID = 'G-7GX263NM76';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#000000',
};

export const metadata = {
  metadataBase: new URL('https://themeadowlens.com'),
  title: "The Meadow Lens | NJ Meadowlands Bird & Wildlife Photography by David McClure",
  description: "Fine art bird, wildlife, nature, and NYC skyline photography from the New Jersey Meadowlands and Atlantic Flyway by Northern NJ photographer David McClure.",
  keywords: [
    "The Meadow Lens",
    "David McClure Photography",
    "NJ Meadowlands Bird Photography",
    "New Jersey Wildlife Photography",
    "Atlantic Flyway Birds",
    "DeKorte Park Photography",
    "Fine Art Nature Prints",
    "Meadowlands Vistas and Scenery",
    "Content Index",
    "Northern NJ Nature Photographer"
  ],
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'YC64-TgHtR5vGImhMtg8fQOqAlxbZvnBQWMAv7BFf5w',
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
  openGraph: {
    title: "The Meadow Lens | NJ Meadowlands Bird & Wildlife Photography by David McClure",
    description: "Fine art photography of birds, wildlife, flora, fauna, and scenic vistas captured across the New Jersey Meadowlands by David McClure.",
    url: 'https://themeadowlens.com',
    siteName: 'The Meadow Lens',
    images: [
      {
        url: 'https://cdn.sanity.io/images/h7ncr8cq/production/eeb19431e524e43391ed803793c9a8f076b20756-1376x768.jpg?w=1200&h=630&fit=crop&q=90&auto=format',
        width: 1200,
        height: 630,
        alt: 'The Meadow Lens — Fine Art Bird & Wildlife Photography by David McClure',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "The Meadow Lens | NJ Meadowlands Bird & Wildlife Photography",
    description: "Fine art bird, wildlife, and nature photography from the New Jersey Meadowlands and Atlantic Flyway by David McClure.",
    images: [
      'https://cdn.sanity.io/images/h7ncr8cq/production/eeb19431e524e43391ed803793c9a8f076b20756-1376x768.jpg?w=1200&h=630&fit=crop&q=90&auto=format',
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {children}
        <Analytics />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics-ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
          `}
        </Script>
      </body>
    </html>
  );
}
