import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { ConditionalNavbar, ConditionalFooter } from "../components/ConditionalLayout";
import LoadingIndicator from "../components/LoadingIndicator";

export const metadata: Metadata = {
  title: "STANDS Facilities — Seamless Spaces. Impactful Events.",
  description: "Book inspiring meeting rooms, conference halls, and event spaces for productive teams and corporate gatherings.",
};

import { ThemeProvider } from "@/components/theme-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F1F5F9]">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <ConditionalNavbar />
          {children}
          <ConditionalFooter />
          <Suspense fallback={null}>
            <LoadingIndicator />
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
