import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mihir Kanojia | Frontend Developer",
  description: "Delhi-based frontend developer building accessible interfaces with React, Next.js and TypeScript. Explore my projects and interactive components.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body id="top" tabIndex={-1} className="flex flex-col focus:outline-none">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem={false}
          storageKey="portfolio-theme-v2"
        >
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
