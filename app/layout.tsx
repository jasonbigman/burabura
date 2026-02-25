import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Burabura - Kyoto Travel Itineraries",
  description: "Discover Kyoto's timeless neighborhoods through walking, temples, and incredible food",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
