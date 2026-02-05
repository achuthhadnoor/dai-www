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
  metadataBase: new URL("https://dai.app"),
  title: "Dai — Menu Bar Calendar for Mac",
  description: "A beautiful menu bar calendar for macOS with meeting reminders. Join Zoom, Meet, or Teams with one click. Never miss a meeting again.",
  keywords: ["calendar", "mac", "menu bar", "meetings", "reminders", "zoom", "google meet", "teams", "productivity"],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32" },
      { url: "/favicon-16x16.png", sizes: "16x16" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Dai — Menu Bar Calendar for Mac",
    description: "A beautiful menu bar calendar for macOS with meeting reminders. Join Zoom, Meet, or Teams with one click.",
    url: "https://dai.app",
    siteName: "Dai",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dai — Menu Bar Calendar for Mac",
    description: "A beautiful menu bar calendar for macOS with meeting reminders. Join Zoom, Meet, or Teams with one click.",
  },
  alternates: {
    canonical: "/",
  },
};

import Header from "@/components/Header";
import { Providers } from "./providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground transition-colors duration-300`}
      >
        <Providers>
          <div className="gradient-bg opacity-50 dark:opacity-100" />
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
