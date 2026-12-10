# Pixel Market

ตลาดประกาศและชุมชนซื้อขายไอเทมในเกม Roblox **Anime Pixel Legends** — รองรับขายทันทีและประมูล (mobile-first, ธีม "ตลาดนักสะสมแห่งแสงดาว")

## สเปก
ดู `anime-pixel-legends-marketplace-spec.md` (v1.0) — Phase 0/1 foundation + frontend ครบ, backend ใช้ in-memory store + Zod validation (ต่อ PostgreSQL ภายหลัง)

## รัน dev
```bash
npm install
cp .env.example .env.local
npm run dev
```
เปิด http://localhost:3000

## คำสั่ง
```bash
npm run build   # production build
npm run lint    # eslint
```

## โครงสร้าง
- `src/app` — App Router pages + API routes
- `src/components` — UI components
- `src/lib` — mock data, validators, in-memory store
- `prisma/` — Prisma schema + migrations (PostgreSQL)
- `public/logo.svg` — brand mark

## Git flow
- `dev` = integration branch
- feature branches → PR (base=dev), ไม่ merge เองจนกว่าเจ้าของอนุมัติ
