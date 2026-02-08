import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Sociodigit — Digital Growth, Engineered for Scale",
  description: "Transforming brands with data-driven digital strategy and creativity.",
};

import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppWidget } from "@/components/ui/WhatsAppWidget";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={cn(inter.variable, outfit.variable, "bg-background text-foreground font-sans antialiased")}>
        <Navbar />
        {children}
        <WhatsAppWidget />
      </body>
    </html>
  );
}
