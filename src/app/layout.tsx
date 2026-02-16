import type { Metadata } from "next";
import { Inter, Syncopate, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

const syncopate = Syncopate({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-accent",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "BrewCode | Architectural Coffee",
  description: "BrewCode: Where precision engineering meets the art of coffee. An architectural approach to the perfect brew.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${syncopate.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}
