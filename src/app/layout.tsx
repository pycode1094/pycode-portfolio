import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { LenisProvider } from "@/components/providers/LenisProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "PyCode — 노진혁 포트폴리오",
  description:
    "AI 강사 노진혁(파이코드)의 유기적·수학적·암시적 무드 3D 인터랙티브 포트폴리오",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${fontVariables} h-full antialiased`}>
      <body className="bg-deep-indigo text-soft-white min-h-full font-sans">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
