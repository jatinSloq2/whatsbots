import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "WhatsBot - Advanced WhatsApp Automation Platform",
  description: "Send bulk messages, create AI chatbots, schedule campaigns, and automate your WhatsApp business communications with WhatsBot.",
  keywords: ["WhatsApp", "automation", "bulk messaging", "chatbot", "marketing", "business"],
  authors: [{ name: "WhatsBot" }],
  openGraph: {
    title: "WhatsBot - Advanced WhatsApp Automation Platform",
    description: "Send bulk messages, create AI chatbots, schedule campaigns, and automate your WhatsApp business communications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsBot - Advanced WhatsApp Automation Platform",
    description: "Send bulk messages, create AI chatbots, schedule campaigns, and automate your WhatsApp business communications.",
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
    <html lang="en">
      <body
        className={`${sora.variable} ${inter.variable} antialiased`}
        style={{
          fontFamily: "var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}