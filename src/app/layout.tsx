import type { Metadata } from "next";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "Shorty — Las historias que nadie te contó",
  description:
    "Entrevistamos a las personas detrás del éxito. Sin cámaras de antes, sin fama. Solo historias reales de gente extraordinaria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
