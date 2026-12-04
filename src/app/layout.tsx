import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Caps Demo",
    template: "%s · Caps Demo",
  },
  description: "A server-rendered cap catalog built with Next.js 15 and RSC.",
};

export const viewport: Viewport = {
  themeColor: "#12100e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-[#12100e] text-stone-100 antialiased">
        {children}
      </body>
    </html>
  );
}
