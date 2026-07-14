import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";

import { cn } from "@/lib/utils";

import "./globals.css";

export const metadata: Metadata = {
  title: "Africa Hall of Fame",
  description:
    "Celebrating the game-changers, innovators, and legends shaping our continent's future.",
  icons: {
    icon: "/halloffame-logo.png",
    shortcut: "/halloffame-logo.png",
    apple: "/halloffame-logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className={cn("bg-[#121212] font-sans text-white", GeistSans.variable)}>
        {children}
      </body>
    </html>
  );
}