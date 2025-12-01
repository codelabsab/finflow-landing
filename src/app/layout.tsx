import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ThemeProvider } from "next-themes";
// import { VWOScript } from "vwo-smartcode-nextjs";

import { ClarityInit } from "~/components/ClarityInit";
import Footer from "~/components/ui/Footer";
import { Navigation } from "~/components/ui/Navbar";
import { env } from "~/env";

import "./globals.css";

import { siteConfig } from "./siteConfig";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://finflow.se"),
  title: siteConfig.name,
  description: siteConfig.description,
  keywords: [
    "Finans",
    "Grafer",
    "Mjukvara",
    "Ekonomi",
    "Finflow",
    "Finflow.se",
    "SIE",
  ],
  authors: [
    {
      name: "Code Labs AB",
      url: "https://codelabs.se",
    },
  ],
  creator: "Code Labs",
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    creator: "@codelabsab",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {env.NEXT_PUBLIC_APP_ENV === "production" && (
        <>
          <GoogleAnalytics gaId="G-NYZJ3ETM7P" />
          {/*<VWOScript accountId="1131246" />*/}
        </>
      )}
      <body
        className={`${inter.className} min-h-screen scroll-auto antialiased selection:bg-indigo-100 selection:text-indigo-700 dark:bg-gray-950`}
      >
        <ClarityInit />
        <ThemeProvider defaultTheme="system" attribute="class">
          <Navigation />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
