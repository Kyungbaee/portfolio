import Link from "next/link";

import ProjectModal from "@/_components/project/ProjectModal";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "zerojuice · 기술 상세 | 김경배",
  description:
    "자율주행 주차 관제 시스템 zerojuice. Java 21 · Spring Boot 3.5.9 백엔드와 React Native 모바일 앱. 김경배의 백엔드(MQTT·SSE·JWT) 및 모바일 앱(실시간 추적·결제) 기여를 정리했습니다.",
};

export default function ZerojuicePage() {
  return (
    <main className="w-full max-w-screen-md mx-auto px-5 md:px-8 py-10 md:py-16">
      <Link href="/#project" className="text-sm text-primary font-semibold no-underline">
        ← 포트폴리오로 돌아가기
      </Link>
      <div className="mt-8">
        <ProjectModal id={1} />
      </div>
    </main>
  );
}
