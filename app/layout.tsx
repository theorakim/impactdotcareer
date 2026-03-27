import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import TabNavigation from "@/components/layout/TabNavigation";

export const metadata: Metadata = {
  title: "impact.career",
  description:
    "임팩트닷커리어 — 임팩트 섹터 커리어 커뮤니티",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#FF4200",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col font-pretendard">
        <Header />
        <main className="mx-auto w-full max-w-lg flex-1 px-4 py-4">
          {children}
        </main>
        <TabNavigation />
      </body>
    </html>
  );
}
