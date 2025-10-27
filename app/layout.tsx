import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Burabura - Japan Travel Itineraries",
  description: "Discover Tokyo neighborhoods through walking, exploring, and finding good food",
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
