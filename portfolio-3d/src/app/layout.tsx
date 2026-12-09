import type { Metadata } from "next";
import { Bebas_Neue, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Abihail Nans Kuiper — ML & Agentic AI 3D Portfolio",
  description:
    "3D Web-Verse portfolio of Abihail Nans Kuiper: Machine Learning, Agentic AI, Sentinel v2, C-MAPSS RUL Forecasting, and Production FastAPI/Kubernetes Systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${bebasNeue.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#080810] text-[#e8e8ec] antialiased selection:bg-[#CC0000]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
