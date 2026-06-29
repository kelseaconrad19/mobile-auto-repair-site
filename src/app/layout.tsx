import type { Metadata } from "next";
import { Nunito_Sans, Space_Grotesk } from "next/font/google";
import { AppChrome } from "@/components/site/app-chrome";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "Dino's Mobile Auto Repair",
    template: "%s | Dino's Mobile Auto Repair"
  },
  description:
    "Honest mobile auto maintenance and light repair serving Searcy, Beebe, and nearby Arkansas communities."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunitoSans.variable} ${spaceGrotesk.variable} min-h-screen antialiased`}>
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
