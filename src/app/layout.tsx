import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import TransitionProvider from "@/components/TransitionProvider";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jacob & Co | Inspired by the Impossible",
  description: "A luxury astronomical watch experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased selection:bg-[#D4AF37]/30 selection:text-white">
      <body className={`${inter.className} bg-black min-h-full flex flex-col m-0 p-0 overflow-x-hidden cursor-none`}>
        <CustomCursor />
        <Navbar />
        <TransitionProvider>{children}</TransitionProvider>
      </body>
    </html>
  );
}
