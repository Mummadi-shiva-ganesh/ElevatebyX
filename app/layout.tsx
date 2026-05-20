import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "elevatebyX | AI Employees for Modern Businesses",
  description:
    "elevatebyX builds autonomous AI agents that automate repetitive business operations for startups and businesses.",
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
