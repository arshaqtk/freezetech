import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";

const zenKaku = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-zen-kaku",
});

export const metadata: Metadata = {
  title: "FREEZETECH — Beat The Heat. Keep Your Edge",
  description: "Thermal performance apparel engineered to beat the heat.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${zenKaku.variable} ${zenKaku.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#06070a] text-white font-sans">
        <SmoothScroll />
        {children}
        <Footer />
      </body>
    </html>
  );
}
