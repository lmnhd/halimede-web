import type { Metadata } from "next";
import { Inter } from "next/font/google";
import halimedeData from "./halimede-data.json";
import type { HalimedeData } from "./halimede-types";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const { company }: HalimedeData = halimedeData as HalimedeData;

const title = `${company.name} - The studio behind Auralvessa`;

export const metadata: Metadata = {
  metadataBase: new URL("https://halimede.tech"),
  title: {
    default: title,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  openGraph: {
    type: "website",
    siteName: company.name,
    url: "/",
    title,
    description: company.description,
  },
  twitter: {
    card: "summary_large_image",
  },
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
