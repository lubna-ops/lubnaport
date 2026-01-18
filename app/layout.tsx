import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lubna Hakim - BIM Engineer Portfolio",
  description: "Professional portfolio of Lubna Hakim, a detail-oriented BIM Engineer with 2+ years of experience in Revit, Navisworks, BIM 360, and AutoCAD.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

