import type { Metadata } from "next";
import "@/styles/maya-theme.css";
import "./globals.css";
import { brandFontVariables } from "@/theme/fonts";
import { CANONICAL_ORIGIN } from "@/config/site";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  // Homepage title, description, canonical and Open Graph (page.tsx is a client
  // component). Every other route segment sets its own, which overrides these.
  ...pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" }),
  icons: {
    icon: "/Purple Caduceus Laurel Monogram.png",
    apple: "/Purple Caduceus Laurel Monogram.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={brandFontVariables}>
      <head>
        <link rel="icon" href="/Purple Caduceus Laurel Monogram.png" type="image/png" />
        <link rel="apple-touch-icon" href="/Purple Caduceus Laurel Monogram.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
        <link rel="stylesheet" href="/css/fathima_combined.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
