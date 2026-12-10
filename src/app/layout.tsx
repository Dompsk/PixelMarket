import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Pixel Market — ตลาดไอเทม Anime Pixel Legends",
  description: "ตลาดประกาศและชุมชนซื้อขายไอเทมในเกม Roblox Anime Pixel Legends รองรับขายทันทีและประมูล",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Navbar />
        <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-6xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
