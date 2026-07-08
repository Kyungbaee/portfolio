import Link from "next/link";

import ProjectModal from "@/_components/project/ProjectModal";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SynchroYou · 기술 상세 | 김경배",
  description:
    "AI 기반 실시간 댄스 싱크로율 측정 서비스 SynchroYou. MediaPipe 포즈 추정과 FastAPI AI 백엔드 인터페이스. 김경배의 실시간 포즈 추정 최적화와 AI 백엔드 인터페이스 기여를 정리했습니다.",
};

export default function SynchroyouPage() {
  return (
    <main className="w-full max-w-screen-md mx-auto px-5 md:px-8 py-10 md:py-16">
      <Link href="/#project" className="text-sm text-primary font-semibold no-underline">
        ← 포트폴리오로 돌아가기
      </Link>
      <div className="mt-8">
        <ProjectModal id={3} />
      </div>
    </main>
  );
}
