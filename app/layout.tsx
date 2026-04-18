import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "2026 NBA Playoffs",
  description: "NBA Playoffs 2026 - Standings, Bracket, and Scores",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="bg-gray-800 text-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center gap-8 h-14">
              <Link href="/" className="font-bold text-xl">🏀 NBA 2026</Link>
              <div className="flex gap-6">
                <Link href="/standings" className="hover:text-gray-300 transition">Standings</Link>
                <Link href="/bracket" className="hover:text-gray-300 transition">Bracket</Link>
                <Link href="/scores" className="hover:text-gray-300 transition">Scores</Link>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
