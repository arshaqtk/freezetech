import type { Metadata } from "next";
import { Poppins, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/layout/Footer";
import LoadingScreen from "./components/layout/LoadingScreen";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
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
      className={`${poppins.variable} ${robotoMono.variable} ${robotoMono.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f5f0eb] text-white font-mono">
        <LoadingScreen />
        {children}
        <Footer />
      </body>
    </html>
  );
}
