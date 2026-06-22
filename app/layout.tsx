import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { LenisProvider } from "@/lib/lenis-provider";
import { Navbar } from "@/components/layout/navbar";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://decemberdelights.example"),
  title: {
    default: "December Delights | Not Just a Cafe",
    template: "%s | December Delights",
  },
  description: "December Delights franchise and cafe commerce platform for authentic flavours, community, and premium cafe culture.",
  openGraph: {
    title: "December Delights",
    description: "Bring the unmistakable vibe and premium culture of December Delights to your city.",
    images: ["/hero-bg.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      </head>
      <body
        className={cn(
          "min-h-screen font-sans antialiased",
          geistSans.variable,
          playfair.variable
        )}
      >
        <LenisProvider>
          <Navbar />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
