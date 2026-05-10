import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "SquadUp — Find Your Squad. Climb The Ranks.",
  description:
    "The ultimate gaming community for APAC — LFG, tournaments, stats, and squads. Join millions of gamers across Japan, Korea, Philippines, Vietnam, Australia, and Indonesia.",
  keywords: [
    "gaming",
    "esports",
    "LFG",
    "tournaments",
    "APAC",
    "squad finder",
    "Valorant",
    "League of Legends",
    "Mobile Legends",
    "PUBG",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
