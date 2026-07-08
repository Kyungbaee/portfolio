// 프로젝트 id → 로고 경로 (zerojuice는 실제 로고, 그 외는 모노그램)
export const PROJECT_LOGO: Record<number, string> = {
  1: "/assets/zerojuice/logo.png",
  2: "/assets/project-logos/boj.svg",
  3: "/assets/project-logos/synchroyou.svg",
  4: "/assets/project-logos/gemma.svg",
  5: "/assets/project-logos/vanguard.svg",
  6: "/assets/sticker/logo.png",
};

export const getProjectLogo = (id: number) => PROJECT_LOGO[id] ?? `/assets/shape-variant-${id % 9}.svg`;
