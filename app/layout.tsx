import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/shared/ui/Navbar";

const font = Nunito({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dental Clinic – Sog‘lom Tishlar va Chiroyli Tabassum",
  description:
    "Zamonaviy stomatologiya xizmatlari: og‘riqsiz tish davolash, implantatsiya, protezlash va keramika qoplamalar bilan chiroyli tabassumga erishing.",
  keywords: [
    "stomatologiya",
    "tish davolash",
    "implantatsiya",
    "protezlash",
    "keramika qoplamalar",
    "og‘riqsiz tish davolash",
    "dental clinic",
    "tish shifokori",
    "namangan",
    "stamatologiya",
    "stamatologia",
  ],
  authors: [{ name: "Dental Clinic", url: "https://yourclinicwebsite.com" }],
  creator: "Dental Clinic",
  publisher: "Dental Clinic",
  openGraph: {
    title: "Dental Clinic – Sog‘lom Tishlar va Chiroyli Tabassum",
    description:
      "Og‘riqsiz tish davolash, implantatsiya, protezlash va keramika qoplamalar bilan professional stomatologiya xizmati.",
    url: "https://yourclinicwebsite.com",
    siteName: "Dental Clinic",
    images: [
      {
        url: "https://yourclinicwebsite.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dental Clinic – Chiroyli Tabassum",
      },
    ],
    locale: "uz_UZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dental Clinic – Sog‘lom Tishlar va Chiroyli Tabassum",
    description:
      "Og‘riqsiz tish davolash, implantatsiya, protezlash va keramika qoplamalar bilan professional stomatologiya xizmati.",
    images: ["https://yourclinicwebsite.com/og-image.jpg"],
    creator: "@DentalClinic",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body className={`${font.className} antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
