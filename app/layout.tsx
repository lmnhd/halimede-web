import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://halimede.tech"),
  title: {
    default: "Halimede AI - Voice agents and operational systems for small business",
    template: "%s | Halimede AI",
  },
  description:
    "Halimede AI builds realtime voice agents, AI workflow integrations, and the operational dashboards that make them useful to a working business.",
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
