import type { Metadata } from "next";
import { TopNav, BottomFooter } from "@/components";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Liveहिंदुस्तान - ताज़ा हिंदी समाचार",
    template: "%s | Liveहिंदुस्तान",
  },
  description: "भारत का प्रमुख हिंदी समाचार पोर्टल। देश, विदेश, खेल, मनोरंजन, व्यापार की ताज़ा खबरें पढ़ें।",
  keywords: ["हिंदी समाचार", "भारत न्यूज़", "ताज़ा खबरें", "लाइव हिंदुस्तान"],
  openGraph: {
    type: "website",
    locale: "hi_IN",
    siteName: "Liveहिंदुस्तान",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className="bg-gray-100 min-h-screen flex flex-col antialiased">
        <TopNav />
        <main className="flex-1">{children}</main>
        <BottomFooter />
      </body>
    </html>
  );
}
