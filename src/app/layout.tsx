import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EntrepreneurAI - Your Business Companion",
  description: "AI-powered chatbot to help entrepreneurs choose their path, build their business, and check legal compliance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
