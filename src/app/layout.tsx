import type { Metadata } from "next";

import "@/app/globals.css";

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
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
