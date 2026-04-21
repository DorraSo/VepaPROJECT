import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Verapara",
  description: "Gestion de votre boutique en ligne",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
        lang="fr"
        className={`${inter.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">
          {children}
        </body>
      </html>
  );
}
