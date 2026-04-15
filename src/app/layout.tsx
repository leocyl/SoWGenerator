import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GapRadar - Find Unmet App Opportunities",
  description:
    "Scan social media for pain points and unmet needs that could become your next app idea.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
