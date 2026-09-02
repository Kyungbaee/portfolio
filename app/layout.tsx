import { Gothic_A1 } from "next/font/google";

import type { Metadata } from "next";

import "./globals.css";

const inter = Gothic_A1({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // 상대경로(og:image·canonical 등)를 절대 URL로 만들 기준. 없으면 localhost:3000으로 박힘
  metadataBase: new URL("https://kyungbae.kro.kr"),
  title: "김경배 | 백엔드 개발자",
  description:
    "데이터의 흐름을 읽어 병목을 분석하고 시스템 성능을 최적화하는 백엔드 개발자 김경배의 포트폴리오입니다. C++의 성능, Java의 안정성, Python의 유연함으로 서비스 트래픽에 맞춰 시스템을 최적화합니다.",
  keywords: ["백엔드 개발자", "서버 개발자", "백엔드 개발자 포트폴리오", "시스템 성능 최적화", "김경배"],
  icons: {
    icon: "/favicon.svg",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout(props: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        {props.children}
        {props.modal}
        <div id="modal-root" />
      </body>
    </html>
  );
}
