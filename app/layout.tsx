import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = "Chá de Casa Nova | Deygles & Luiza";
const description =
  "Esperamos você para celebrar conosco no dia 01 de novembro de 2026, às 14h30, em Campo do Coelho - Nova Friburgo.";

export const viewport: Viewport = {
  themeColor: "#7d9b68",
  colorScheme: "light",
};

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Chá de Casa Nova — Deygles & Luiza",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Deygles & Luiza",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
  keywords: [
    "Chá de Casa Nova",
    "Deygles e Luiza",
    "Campo do Coelho",
    "Nova Friburgo",
  ],
  authors: [{ name: "Deygles & Luiza" }],
  creator: "Deygles & Luiza",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    siteName: "Chá de Casa Nova — Deygles & Luiza",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Convite do Chá de Casa Nova de Deygles e Luiza",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${cormorant.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
