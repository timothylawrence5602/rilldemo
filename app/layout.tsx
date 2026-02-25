import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rill.so"),

  title: "Engineers Who Ship",
  description: "Curated intros to early-stage founders.",

  openGraph: {
    title: "Engineers Who Ship",
    description: "Curated intros to early-stage founders.",
    url: "https://rill.so",
    siteName: "Rill",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Engineers Who Ship - Rill",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Engineers Who Ship",
    description: "Engineers who ship.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
