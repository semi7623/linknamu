# 링크나무

내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하는 서비스입니다.

## 시작하기

```bash
npm install
cp .env.example .env.local   # MONGODB_URI 입력
npm run dev                  # http://localhost:3000
```

## 수정할 곳

- 프로필·링크 정보: `src/data/profile.ts`
- 프로필 사진: `public/profile.svg`를 교체하거나 `avatar` 경로를 변경

## 클릭 수 집계

- 링크를 클릭하면 `POST /api/clicks`로 기록되며, MongoDB `clicks` 컬렉션에 링크 ID별로 누적됩니다.
- 링크별 클릭 수는 `GET /api/clicks`로 확인할 수 있습니다.
- `MONGODB_URI`가 없으면 페이지는 그대로 동작하고 집계만 비활성화됩니다(503 응답).

## 배포 (Vercel)

Vercel 프로젝트의 Environment Variables에 `MONGODB_URI`, `MONGODB_DB`를 등록하세요.
MongoDB Atlas의 Network Access에서 Vercel 접속을 허용해야 합니다(예: `0.0.0.0/0`).
