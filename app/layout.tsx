import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Beyond Classroom: Business & Entrepreneurship | Learn by doing",
  description:
    "A hands-on programme where kids spot real problems, create, pitch and test ideas with real people, and grow the confidence school can't teach. Join the waitlist.",
  openGraph: {
    title: "Beyond Classroom: Business & Entrepreneurship | Learn by doing.",
    description: "A hands-on programme where kids spot real problems, create, pitch and test ideas with real people, and grow the confidence school can't teach.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
