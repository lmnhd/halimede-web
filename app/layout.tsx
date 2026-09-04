import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://halimede.tech"),
  title: {
    default: "Halimede AI - Voice agents, data operations, and business systems",
    template: "%s | Halimede AI",
  },
  description:
    "Halimede AI builds realtime voice agents, web-data workflows, AI integrations, and the operational systems that turn them into useful business tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
