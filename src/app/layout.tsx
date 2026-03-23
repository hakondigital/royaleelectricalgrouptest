import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Royale Electrical Group | Licensed Electricians — Australia",
  description:
    "More than just electricians — your trusted partners in keeping your home safe. 24/7 emergency electrical services, installations, repairs & maintenance across Australia.",
  keywords:
    "electrician, electrical services, emergency electrician, Australia, wiring, rewiring, air conditioning, safety inspections, Royale Electrical Group",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
