import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hair Oil Gallery",
  description: "Stylized bottle gallery for popular hair oils"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
