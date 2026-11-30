import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Cardinal Principals — Advisory for PE-backed industrials",
  description:
    "Operators who have done it, advising the leaders who must. Boutique advisory firm partnering with PE sponsors and portfolio-company CEOs on turnarounds, growth strategy, and organizational redesign.",
  openGraph: {
    title: "Cardinal Principals — Advisory for PE-backed industrials",
    description:
      "Operators who have done it, advising the leaders who must. Boutique advisory firm partnering with PE sponsors and portfolio-company CEOs on turnarounds, growth strategy, and organizational redesign.",
    type: "website",
    images: [
      {
        url: "/cardinal.png?v=2",
        width: 203,
        height: 203,
        alt: "Cardinal Principals",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Cardinal Principals — Advisory for PE-backed industrials",
    description:
      "Operators who have done it, advising the leaders who must.",
    images: ["/cardinal.png?v=2"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Sentient (Indian Type Foundry) served from Fontshare's CDN — the
            ITF Free Font License forbids committing the font files to a public repo. */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=sentient@1,2&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
