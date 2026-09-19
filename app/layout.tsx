import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";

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
    "Developer & Machine Learning Engineer specializing in intuitive interfaces, AI solutions, and impactful web/mobile products.",
  keywords: [
    "Software Developer",
    "Machine Learning Developer",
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
        className={`antialiased font-sans ${geistSans.variable} ${geistMono.variable}`}
        style={{
          fontFamily: `var(--font-geist-sans), sans-serif`,
        }}
      >
        <SmoothScroll>
          <Navbar />

          <main className="w-full pt-20">{children}</main>

          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
