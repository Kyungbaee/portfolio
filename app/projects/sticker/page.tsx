import Link from "next/link";

import ProjectModal from "@/_components/project/ProjectModal";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "STICKER · 기술 상세 | 김경배",
  description:
    "AI 패션 코디 추천 서비스 STICKER. React Native · Spring Boot · FastAPI 3-tier 아키텍처. 프론트엔드 리드 김경배의 Meshy/SSE 풀스택, 코디 메이커, 음성 보정, 이미지 캐싱 기여를 정리했습니다.",
};

export default function StickerPage() {
  return (
    <main className="w-full max-w-screen-md mx-auto px-5 md:px-8 py-10 md:py-16">
      <Link href="/#project" className="text-sm text-primary font-semibold no-underline">
        ← 포트폴리오로 돌아가기
      </Link>
      <div className="mt-8">
        <ProjectModal id={6} />
      </div>
    </main>
  );
}
