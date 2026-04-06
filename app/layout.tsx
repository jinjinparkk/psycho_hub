import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Link from "next/link";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "PsychoHub — 심리테스트 커뮤니티",
    template: "%s | PsychoHub",
  },
  description: "연애 유형, MBTI, 스트레스 해소 유형 등 다양한 심리테스트를 즐기고 결과를 공유하세요!",
  keywords: ["심리테스트", "MBTI", "연애유형", "성격테스트", "심리"],
  openGraph: {
    siteName: "PsychoHub",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <head>
        {/* AdSense 스크립트 — 실제 배포 시 data-ad-client 값 입력 */}
        {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous" /> */}
      </head>
      <body className="min-h-full flex flex-col bg-[#faf8ff]">
        <Nav />
        <Toaster position="top-center" richColors />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-gray-100 bg-white mt-12 py-6 px-4 text-center text-xs text-gray-400">
          <p className="mb-1">
            <Link href="/tests" className="hover:text-purple-600 transition">테스트</Link>
            {" · "}
            <Link href="/community" className="hover:text-purple-600 transition">커뮤니티</Link>
          </p>
          <p>© 2025 PsychoHub. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
