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
  title: "Dai — Menu Bar Calendar for Mac",
  description: "A beautiful menu bar calendar for macOS with meeting reminders. Join Zoom, Meet, or Teams with one click. Never miss a meeting again.",
  keywords: ["calendar", "mac", "menu bar", "meetings", "reminders", "zoom", "google meet", "teams"],
  openGraph: {
    title: "Dai — Menu Bar Calendar for Mac",
    description: "A beautiful menu bar calendar for macOS with meeting reminders. Join Zoom, Meet, or Teams with one click.",
    type: "website",
  },
};

import Header from "@/components/Header";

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
        <div className="gradient-bg" />
        <Header />
        {children}
      </body>
    </html>
  );
}
