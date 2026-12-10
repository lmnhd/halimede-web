import type { Metadata } from "next";
import { Hanken_Grotesk, Libre_Caslon_Display } from "next/font/google";
import halimedeData from "./halimede-data.json";
import type { HalimedeData } from "./halimede-types";
import "./globals.css";

const displayFont = Libre_Caslon_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const sansFont = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const { company }: HalimedeData = halimedeData as HalimedeData;

const title = `${company.name} - We make apps worth getting lost in`;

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
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
