import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["600"] });

export const metadata: Metadata = {
  title: "Beyond Classroom by Polygnan | A 5-day business camp for kids aged 10–14",
  description:
    "In 5 days your child spots problems, pitches to a bank, makes a product, sells to real customers, repays a loan and keeps the profit. Join the waitlist.",
  openGraph: {
    title: "Beyond Classroom by Polygnan | Five days. One real business.",
    description: "A 5-day day camp where kids aged 10–14 run a real small business, with real money and real customers.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable} ${caveat.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
