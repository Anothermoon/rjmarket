import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "RJ Market | 锐竞科技 - 科研服务生态平台",
    template: "%s | RJ Market",
  },
  description:
    "广州锐竞信息科技有限公司（RJ Market）致力打造科研领域的“美团”，连接供应商、科研院所与实验室，构建一站式科研服务闭环。提供科研采购、实验室安全管理、危化品管理等全生态数字化解决方案。",
  keywords: [
    "科研采购",
    "科研服务生态",
    "实验室管理系统",
    "危化品管理",
    "锐竞科技",
    "RJ Market",
    "科研供应链",
    "广州锐竞",
  ],
  authors: [{ name: "RJ Market Team", url: "https://www.rjmart.net" }],
  creator: "广州锐竞信息科技有限公司",
  publisher: "广州锐竞信息科技有限公司",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://www.rjmart.net",
    title: "RJ Market | 锐竞科技 - 构建科研领域的数字化生态",
    description:
      "以科研采购为入口，连接供应商、科研院所与实验室，打造科研领域的“美团”。",
    siteName: "RJ Market 锐竞科技",
    images: [
      {
        url: "/og-image.jpg", // 需要添加此图片
        width: 1200,
        height: 630,
        alt: "RJ Market - 科研服务生态",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RJ Market | 锐竞科技",
    description: "构建科研领域的数字化生态，打造科研领域的“美团”。",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.rjmart.net",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white selection:bg-blue-500/30 selection:text-blue-200`}
      >
        {children}
      </body>
    </html>
  );
}
