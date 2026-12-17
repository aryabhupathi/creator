import type { Metadata } from "next";
import { Geist, Inter, Figtree, DM_Sans, Urbanist } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/store/app-store";
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});
const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
});
export const metadata: Metadata = {
  title: "Creators.app — Creator Platform & 1:1 Bookings",
  description:
    "Creator registration, customizable bio-link website, and 1:1 fan & brand call bookings dashboard.",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${inter.variable} ${figtree.variable} ${dmSans.variable} ${urbanist.variable}`}
    >
      <body className="min-h-screen bg-white text-[#18171d] antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
