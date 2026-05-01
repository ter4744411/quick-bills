import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quick Bills",
  description: "Split bills quickly and easily",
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
