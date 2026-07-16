import type { Metadata } from "next";
import { Geist, Lora } from "next/font/google";

import "@/app/globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Ember",
  description: "An AI-powered future-self vault.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${lora.variable} antialiased`}>{children}</body>
    </html>
  );
}
