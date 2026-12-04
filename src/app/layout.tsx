import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Caps Demo",
    template: "%s · Caps Demo",
  },
  description: "A server-rendered cap catalog built with Next.js 15 and RSC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-[#f7f4ee] text-stone-900 antialiased">
        {children}
      </body>
    </html>
  );
}
