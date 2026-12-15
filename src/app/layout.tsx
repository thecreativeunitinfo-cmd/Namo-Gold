import type { Metadata } from "next";
import { Poppins, Montserrat, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Namo Gold & Diamond | Purity & Surety — Chhatrapati Sambhajinagar",
    template: "%s | Namo Gold & Diamond",
  },
  description:
    "Namo Gold & Diamond showroom at Matrix Business Center, Shriram Chowk, Kalda Corner, Chhatrapati Sambhajinagar. Explore Gold, Diamond, Bridal, Coins & Silver collections.",
  icons: {
    icon: "/brand/namo-logo-white.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mr"
      className={`${poppins.variable} ${montserrat.variable} ${notoDevanagari.variable}`}
    >
      <body className="min-h-screen bg-[#441B5D] text-[#F4E4FC] antialiased">
        {children}
      </body>
    </html>
  );
}
