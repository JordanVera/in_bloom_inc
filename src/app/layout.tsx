import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY } from "@/lib/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: `In Bloom Inc. — Houston Florist`,
  description:
    "In Bloom Inc. is Houston's premier one-stop-shop for upscale wedding and event design — florals, fine linens, lighting, draping, and custom prop fabrication.",
  keywords:
    "In Bloom Inc. Houston, wedding florist Houston, event design Houston, fine linens Houston,  florist, AIFD Houston",
  openGraph: {
    title: `In Bloom Inc. — Houston Florist`,
    description:
      "Full-service wedding and event design — florals, linens, lighting, draping, and custom installations across Houston.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
