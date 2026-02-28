import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const glacial = localFont({
  src: [
    {
      path: "../public/fonts/GlacialIndifference-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/GlacialIndifference-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-glacial",
});

export const metadata: Metadata = {
  title: "Aura Ledger — Invoice Generator",
  description:
    "Crafted invoices, financial clarity. A premium invoice generator with skeuomorphic design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${glacial.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
