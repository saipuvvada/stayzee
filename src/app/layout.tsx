import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StaYZee | Your PG. Our Digital Touch.",
  description:
    "Launch a professional, direct-booking website for your PG, hostel, or coliving space. Explore live PG templates, submit your property details, and go live fast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans min-h-screen">{children}</body>
    </html>
  );
}
