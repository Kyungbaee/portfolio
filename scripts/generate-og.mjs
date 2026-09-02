// OG 썸네일 재생성: scripts/og.svg -> app/opengraph-image.png (1200x630)
// 다른 회사용으로 재브랜딩할 때 og.svg의 색/이름만 바꾼 뒤 실행하세요.
//   node scripts/generate-og.mjs  →  이후 `npm run build` 로 반영
// 한글 렌더링에는 시스템에 한글 폰트(예: NanumGothic)가 필요합니다.
//   설치 예: ~/.local/share/fonts 에 NanumGothic-Regular/Bold.ttf 두고 `fc-cache -f`
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const svg = readFileSync(join(here, "og.svg"));
const out = join(here, "..", "app", "opengraph-image.png");

const info = await sharp(svg, { density: 200 }).resize(1200, 630).png({ compressionLevel: 9 }).toFile(out);
console.log(`OG image written: ${out} (${info.width}x${info.height}, ${info.size} bytes)`);
