import type { Metadata } from "next";
import { Playfair_Display, Open_Sans } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair-display",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "Dolce Rosé | Pastelería Creativa en Perú",
  description:
    "Pastelería artesanal y creativa ubicada en Perú. Tortas personalizadas, cupcakes y postres únicos para todos tus momentos especiales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfairDisplay.variable} ${openSans.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
