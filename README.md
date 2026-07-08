# 김경배 포트폴리오

> [kyungbae.kro.kr](https://kyungbae.kro.kr)

Next.js App Router로 만든 개인 포트폴리오 사이트입니다. 소개·경력·기술 스택·프로젝트 콘텐츠는 PostgreSQL(Prisma)로 관리합니다.

## Stack

- Next.js 14 (App Router) · TypeScript · Tailwind CSS
- Prisma · PostgreSQL
- Framer Motion

## 로컬 실행

```bash
npm install
cp .env.example .env   # DB 연결 정보 입력
npx prisma generate
npm run dev
```

## 빌드 · 배포

```bash
npm run build
npm start
```
