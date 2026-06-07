import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "VibeCode Academy | Vibe Coding Courses",
    template: "%s | VibeCode Academy"
  },
  description: "A premium course platform for AI-native builders, creators, and product engineers.",
  openGraph: {
    title: "VibeCode Academy",
    description: "World-class vibe coding courses, AI mentorship, certificates, and creator workflows.",
    images: ["/og.png"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="noise" />
        <SiteNav />
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
