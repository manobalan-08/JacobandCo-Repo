import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Astronomical Timepiece | Luxury Experience",
  description: "A high-end interactive landing page for a luxury astronomical wristwatch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased text-white bg-[#0B0B0F]">
      <body className={`${inter.className} min-h-full flex flex-col m-0 p-0`}>
        {children}
      </body>
    </html>
  );
}
