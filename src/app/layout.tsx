import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Plus_Jakarta_Sans,
  Noto_Sans_KR,
} from "next/font/google";
import "./globals.css";
import { TaekwondoBackdrop } from "@/components/TaekwondoBackdrop";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-kr",
  subsets: ["latin"],
  weight: ["700", "900"],
});

export const metadata: Metadata = {
  title: "National Taekwon-Do Federation (NTF) | ITF UK MO#466",
  description:
    "Official web portal of the National Taekwon-Do Federation (NTF), affiliated to International Taekwon-Do Federation UK MO#466. Training, Member Portal, and Championships.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${jakartaSans.variable} ${notoSansKr.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-gray-900 font-sans selection:bg-[#1A6B5C] selection:text-white">
        <TaekwondoBackdrop />
        {children}
      </body>
    </html>
  );
}
