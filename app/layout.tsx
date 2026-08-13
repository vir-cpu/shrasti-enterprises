import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans, Geist_Mono, Montserrat } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

// ← This was missing — your hero uses it
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://shrastienterprises.com'),
  title: 'Shrasti Enterprises | Packaging Materials Manufacturer in Haridwar',
  description: 'Factory-direct BOPP tapes, stretch films, poly bags, and industrial packaging materials manufactured in SIDCUL Haridwar.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Shrasti Enterprises | Packaging Materials Manufacturer in Haridwar',
    description: 'Industrial packaging materials for bulk buyers across North India.',
    url: '/',
    siteName: 'Shrasti Enterprises',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${playfair.variable} ${dmSans.variable} ${geistMono.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      {/* THIS runs before anything renders — no flash */}
      <head>
      <meta name="google-site-verification" content="jzglO0a6bIr6AXY_N1EglUN6ebWCfQJN1f9KakRBZN0" />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              try {
                var theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch(e) {}
            })();
          `,
        }}
      />
      </head>
      <body className="antialiased" style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  )
}
