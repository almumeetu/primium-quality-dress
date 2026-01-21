import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "প্রিমিয়াম Quality Dress",
  description: "প্রতিটি পোশাক সাবধানে নির্বাচিত এবং প্রিমিয়াম কোয়ালিটি নিশ্চিত",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
