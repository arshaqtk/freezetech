import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Footer from "./components/layout/Footer";
import LoadingScreen from "./components/layout/LoadingScreen";

const abcFavoritSans = localFont({
  src: [
    {
      path: "../public/ABC Favorit/ABCFavoritMono-Book.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/ABC Favorit/ABCFavorit-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-abc-favorit",
});

const abcFavoritMono = localFont({
  src: [
    {
      path: "../public/ABC Favorit/ABCFavoritMono-Book.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/ABC Favorit/ABCFavoritMono-BookItalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/ABC Favorit/ABCFavoritMono-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/ABC Favorit/ABCFavoritMono-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-abc-favorit-mono",
});

export const metadata: Metadata = {
  title: "FREEZETECH — Beat The Heat. Keep Your Edge",
  description: "Thermal performance apparel engineered to beat the heat.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${abcFavoritSans.variable} ${abcFavoritMono.variable} ${abcFavoritMono.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f5f0eb] text-white font-mono">
        <LoadingScreen />
        {children}
        <Footer />
      </body>
    </html>
  );
}
