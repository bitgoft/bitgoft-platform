import type { Metadata } from "next";
import { Inter } from "next/font/google"; 
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// تنظیم فونت
const inter = Inter({ subsets: ["latin"] });

// 1. تنظیمات سئو و متادیتا
export const metadata: Metadata = {
  metadataBase: new URL('https://bitgoft.com'), 
  title: {
    default: 'BitGoft | Digital Sovereignty',
    template: '%s | BitGoft Platform',
  },
  description: 'Architecting the infrastructure for responsible AI governance and digital assets.',
  keywords: ['AI Governance', 'BitGoft', 'Digital Sovereignty', 'Blockchain', 'Next.js'],
  openGraph: {
    title: 'BitGoft Platform',
    description: 'The future of responsible AI.',
    type: 'website',
    locale: 'en_US',
    siteName: 'BitGoft',
  },
  robots: {
    index: true,
    follow: true,
  },
};

// 2. بدنه اصلی سایت (این همان بخشی است که گم شده بود)
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-background text-white`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}