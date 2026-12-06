import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import Preloader from "@/components/motion/Preloader";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Turn2Grow — Software That Drives Growth",
    template: "%s · Turn2Grow",
  },
  description:
    "Turn2Grow builds modern websites, custom platforms and SEO-driven digital experiences that help businesses grow faster.",
  keywords: [
    "software development",
    "web development",
    "Next.js development",
    "SEO",
    "custom software",
    "Turn2Grow",
    "T2G",
  ],
  openGraph: {
    title: "Turn2Grow — Software That Drives Growth",
    description: "Modern software, design and growth engineering for ambitious businesses.",
    type: "website",
    url: siteUrl,
    siteName: "Turn2Grow",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turn2Grow — Software That Drives Growth",
    description: "Modern software, design and growth engineering for ambitious businesses.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink text-white antialiased" suppressHydrationWarning>
        <Preloader />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
