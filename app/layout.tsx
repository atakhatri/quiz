import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Overlay from "@/components/overlay";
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
  title: "Simple Quiz App",
  description:
    "Test your knowledge with this simple quiz app built with Next.js and TypeScript.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <Overlay />
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
