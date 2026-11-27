import type { Metadata } from "next";
import { Roboto_Mono, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";

const zenKaku = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-zen-kaku",
});

const robotoMono = Roboto_Mono({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto-mono",
});

export const metadata: Metadata = {
  title: "FREEZETECH — Beat The Heat. Keep Your Edge",
  description: "Thermal performance apparel engineered to beat the heat.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${zenKaku.variable} ${robotoMono.variable} ${zenKaku.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f5f0eb] text-white font-sans">
        {children}
        <Footer />
      </body>
    </html>
  );
}
