import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppwriteProvider } from "@/app/context/AppwriteContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CodeCanvas - AI-Powered Code Snippet Builder",
  description:
    "Create beautiful code snippets with AI-powered explanations and automatic PNG generation. Save, share, and showcase your code.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppwriteProvider>{children}</AppwriteProvider>
      </body>
    </html>
  );
}
