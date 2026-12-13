import { Geist, Geist_Mono } from "next/font/google";
import { Inter, Zen_Dots } from "next/font/google";
import "./globals.css";
import TransitionProvider from "@/providers/TransitionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const zenDots = Zen_Dots({
  weight: "400",
  variable: "--font-zen-dots",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://revanshu.vercel.app"),
  title: "Revanshu | Product Builder",
  description: "Product builder crafting & shipping web apps, developer tools, and interactive digital products.",
  icons: {
    icon: "/images/fav.webp",
  },
  openGraph: {
    type: "website",
    title: "Revanshu | Product Builder",
    description: "Product builder crafting & shipping web apps, developer tools, and interactive digital products.",
    images: [
      {
        url: "/images/twitter-header.webp",
        width: 1200,
        height: 630,
        alt: "Revanshu — Product Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Revanshu | Product Builder",
    description: "Product builder crafting & shipping web apps, developer tools, and interactive digital products.",
    images: ["/images/twitter-header.webp"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${zenDots.variable} antialiased`}
      >
        <TransitionProvider>
          {children}
        </TransitionProvider>
      </body>
    </html>
  );
}
