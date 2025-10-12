import type { Metadata } from "next";
import { AppwriteProvider } from "@/app/context/AppwriteContext";
import "./globals.css";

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
      <body>
        <AppwriteProvider>{children}</AppwriteProvider>
      </body>
    </html>
  );
}
