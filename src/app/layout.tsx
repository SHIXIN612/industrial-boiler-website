import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSans = Noto_Sans_SC({
  subsets: ["latin"],
  variable: "--font-noto-sans-sc",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Industrial Boiler Solutions | 工业锅炉系统解决方案",
  description:
    "工业锅炉企业官网 Demo，展示工业锅炉、蒸汽锅炉、低氮燃烧技术与智慧热能系统解决方案。",
  keywords: [
    "工业锅炉",
    "蒸汽锅炉",
    "热水锅炉",
    "低氮燃烧",
    "智慧热能系统",
    "工业能源装备",
  ],
  authors: [{ name: "Industrial Boiler Solutions" }],
  creator: "Industrial Boiler Solutions",
  metadataBase: new URL("https://industrial-boiler-demo.example.com"),
  openGraph: {
    title: "Industrial Boiler Solutions | 工业锅炉系统解决方案",
    description:
      "工业锅炉企业官网 Demo，展示工业锅炉、蒸汽锅炉、低氮燃烧技术与智慧热能系统解决方案。",
    type: "website",
    locale: "zh_CN",
    siteName: "Industrial Boiler Solutions",
    images: [
      {
        url: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "工业能源装备系统",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08111f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${inter.variable} ${notoSans.variable}`}>
      <body className="font-[family-name:var(--font-noto-sans-sc)] antialiased">
        {children}
      </body>
    </html>
  );
}
