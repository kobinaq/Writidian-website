import type { Metadata } from "next";
import Script from "next/script";
import {
  fraunces,
  handlee,
  lora,
  merriweather,
  sourceSans,
} from "@/app/fonts";
import { CustomCursor } from "@/components/custom-cursor";
import { SoundProvider } from "@/components/sound-context";
import { SITE, SITE_URL } from "@/lib/constants";
import "./globals.css";

/** The nib mark, reused for share cards. Same assets the custom cursor uses. */
const LOGO = {
  dark: "/images/cursor-dark.png",
  light: "/images/cursor-light.png",
  width: 149,
  height: 249,
} as const;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  icons: {
    icon: [{ url: "/images/fav.icon.png", type: "image/png" }],
    apple: [{ url: "/images/fav.icon.png", type: "image/png" }],
  },
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    type: "website",
    url: "/",
    siteName: SITE.name,
    images: [
      {
        url: LOGO.dark,
        width: LOGO.width,
        height: LOGO.height,
        alt: `${SITE.name} logo`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: SITE.name,
    description: SITE.description,
    images: [LOGO.dark],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSans.variable} ${lora.variable} ${handlee.variable} ${merriweather.variable} h-full antialiased`}
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-03PTJD6QGR"
          strategy="beforeInteractive"
        />
        <Script id="google-analytics" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-03PTJD6QGR');
          `}
        </Script>
      </head>
      <body className="min-h-full overflow-x-hidden bg-paper font-sans text-ink">
        <SoundProvider>
          <div className="grain" aria-hidden />
          <CustomCursor />
          {children}
        </SoundProvider>
      </body>
    </html>
  );
}
