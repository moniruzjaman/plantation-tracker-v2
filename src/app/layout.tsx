import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { LangProvider } from "@/lib/i18n";

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://plantation-tracker-v2.vercel.app"),
  title: "Plantation Tracker — Satellite + Carbon Command Center",
  description: "Monitor plantations, track tree survival and growth, and support transparent carbon accounting.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "KrishiAI Plantation Tracker",
    title: "Plantation Tracker — Satellite + Carbon Command Center",
    description: "Monitor plantations, track tree survival and growth, and support transparent carbon accounting.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "KrishiAI Plantation Tracker" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plantation Tracker — Satellite + Carbon Command Center",
    description: "Monitor plantations, track tree survival and growth, and support transparent carbon accounting.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body
        className={`${notoBengali.variable} ${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <LangProvider>
          {children}
          <Toaster />
        </LangProvider>
      </body>
    </html>
  );
}