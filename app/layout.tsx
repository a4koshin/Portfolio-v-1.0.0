import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kooshin",
  description:
    "Developer & Designer specializing in intuitive interfaces and impactful web/mobile solutions.",
  keywords: [
    "Software Developer",
    "UI/UX Designer",
    "React",
    "Next.js",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: "Kooshin" }],
  creator: "Kooshin",
  icons: {
    icon: [{ url: "/favicon.svg" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="mx-auto max-w-7xl pt-16 md:pt-12 px-4">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
