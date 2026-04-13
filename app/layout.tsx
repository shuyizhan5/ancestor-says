import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "祖宗请发言 — 古人锐评你的感情问题",
  description: "输入你的感情困惑，让李白、苏轼、诸葛亮帮你看清。有趣、犀利、有情绪价值的 AI 感情锐评。",
  keywords: ["感情", "AI", "李白", "苏轼", "诸葛亮", "情感", "古人", "锐评"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#faf9f7]">{children}</body>
    </html>
  );
}
