import type { Metadata } from "next";
import { Anton, DM_Sans, Allura } from "next/font/google";
import SiteHeader from "@/components/layout/site-header";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--type-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--type-body",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--type-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Laura Maithya",
    template: "%s | Laura Maithya",
  },
  description:
    "A personal space for curiosity, research, technology, travel and exploration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${dmSans.variable} ${allura.variable}`}
    >
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}

