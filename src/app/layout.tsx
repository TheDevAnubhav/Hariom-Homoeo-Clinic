import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LanguageProvider } from "@/contexts/language-context";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hariom Homoeo Clinic - Natural Healing, Lasting Wellness",
  description:
    "Expert homoeopathic treatment for women's health, skin conditions, and veterinary care. Evidence-based, personalized healing for lasting results.",
  keywords: [
    "homoeopathy",
    "homoeopathic clinic",
    "women's health",
    "PCOS treatment",
    "skin care",
    "veterinary homoeopathy",
    "natural healing",
    "holistic healthcare",
  ],
  authors: [{ name: "Hariom Homoeo Clinic" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://hariomhomoeoclinic.com",
    title: "Hariom Homoeo Clinic - Natural Healing, Lasting Wellness",
    description:
      "Expert homoeopathic treatment for women's health, skin conditions, and veterinary care.",
    siteName: "Hariom Homoeo Clinic",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hariom Homoeo Clinic - Natural Healing, Lasting Wellness",
    description:
      "Expert homoeopathic treatment for women's health, skin conditions, and veterinary care.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">
        <LanguageProvider>
          <Header />
          <div className="min-h-screen">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
