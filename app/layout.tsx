import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Infocera | Seamless Connections",
  description:
    "Leading IT services provider delivering innovative technology solutions that drive business growth and digital transformation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}