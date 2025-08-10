import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://fixandflexwellness.com'),
  title: "Fix & Flex Wellness | Sylvester Mkali - Fitness Coach",
  description: "Transform your life with Sylvester Mkali, fitness coach and wellness expert. Get personalized coaching, workout plans, and nutrition guidance. Book your free consultation today!",
  keywords: "fitness coach, wellness expert, personal training, workout plans, nutrition, transformation, Sylvester Mkali, fixandflexwellness",
  authors: [{ name: "Sylvester Mkali" }],
  openGraph: {
    title: "Fix & Flex Wellness | Sylvester Mkali",
    description: "Transform your life with personalized fitness coaching and wellness guidance.",
    url: "https://fixandflexwellness.com",
    siteName: "Fix & Flex Wellness",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sylvester Mkali - Fitness Coach",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fix & Flex Wellness | Sylvester Mkali",
    description: "Transform your life with personalized fitness coaching and wellness guidance.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`} suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
