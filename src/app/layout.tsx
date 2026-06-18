import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SmartMoneyPath — Master Your Money, Design Your Rich Life",
    template: "%s | SmartMoneyPath",
  },
  description:
    "Take control of your financial future with practical, actionable personal finance education. Budgeting, investing, retirement, debt freedom, and more — inspired by Ramit Sethi's I Will Teach You to Be Rich.",
  keywords: [
    "personal finance",
    "budgeting",
    "investing",
    "retirement planning",
    "debt freedom",
    "conscious spending",
    "financial independence",
    "Ramit Sethi",
    "rich life",
  ],
  authors: [{ name: "SmartMoneyPath" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://smartmoneypath.com",
    siteName: "SmartMoneyPath",
    title: "SmartMoneyPath — Master Your Money, Design Your Rich Life",
    description:
      "Practical personal finance education for real people. Join thousands building their rich life.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SmartMoneyPath — Master Your Money, Design Your Rich Life",
    description: "Practical personal finance education for real people.",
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
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
