import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "pagina-netfli | Streaming",
  description: "Plataforma de streaming con estética pizarra y ámbar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={geist.variable}>
      <body className="min-h-screen bg-[#070b14] font-sans text-slate-100 antialiased selection:bg-red-900 selection:text-red-100">
        {children}
      </body>
    </html>
  );
}