# Pixel Market — Development Workflow

ทำซ้ำได้ทุกฟีเจอร์ โดยปฏิบัติตามขั้นตอนนี้ทุกครั้ง

## 0. เครื่องมือที่ต้องมี
- **Git/GitHub CLI (`gh`)**: ติดตั้งแล้ว (v2.106+) และ login แล้ว
- **Browser automation**: ใช้ `browse` (Chrome extension) สำหรับ screenshot/eval; Playwright ยังไม่ได้ติดตั้งใน repo (ติดตั้งได้ด้วย `npm i -D @playwright/test` หากต้องการ E2E)
- **Node/npm**: Node v26, npm v11

## 1. ก่อนเริ่มงาน
```bash
cd /Users/dompsk/Project-Exp/PixelMarket
cat AGENTS.md
git status
git branch --show-current
git remote -v
```
- ตรวจสเปก `anime-pixel-legends-marketplace-spec.md` ที่เกี่ยวข้อง
- ยืนยัน working tree clean; ถ้ามี uncommitted changes ให้ตรวจว่าเป็นงานของใคร ห้ามทับ/ลบ

## 2. แตก feature branch จาก dev
```bash
git checkout dev && git pull origin dev
git checkout -b feature/<name>   # หรือ fix/, chore/
```
ห้ามแก้ `main` หรือ `dev` โดยตรง

## 3. Baseline screenshot (ก่อนแก้)
- เปิด dev server: `npm run dev`
- ใช้ `browse` เปิด `http://localhost:3000` ที่ desktop (1440×900) และ mobile (390×844)
- บันทึก screenshot เป็น baseline (เก็บใน `/tmp/scratchpad/` หรือแนบใน PR)

## 4. แก้โค้ดจริง
- แก้ตามสเปก/ธีม; อย่าเปลี่ยนกติกาประมูล/Social Credit
- คงฟังก์ชันและ route เดิม

## 5. ตรวจภาพหลังแก้
- เปิดเว็บที่ viewport เดิม (desktop + mobile)
- เปรียบเทียบกับ baseline; ถ้าไม่ตรงเกณฑ์ ให้ปรับและตรวจซ้ำ
- ห้ามสรุปว่าเสร็จจนเห็นผลใน browser

## 6. รันการตรวจ
```bash
npm run lint
npm run build
# typecheck รวมใน build (tsc)
# tests: ยังไม่มี (เพิ่มได้ภายหลัง)
```
แก้ปัญหาที่เกิดจากงานนี้ก่อนไปต่อ

## 7. Commit & Push & PR
```bash
git add -A
git commit -m "<type>: <description>"
git push -u origin feature/<name>
gh pr create --base dev --head feature/<name> --title "..." --body "..."
```
ห้าม merge PR หรือ deploy production เอง — รอเจ้าของอนุมัติ

## 8. รายงาน
- Screenshot ก่อน/หลัง (desktop + mobile)
- ผล lint/typecheck/build
- Branch, commit hash, PR link
- สิ่งที่ยังต้องทำ

## หมายเหตุ
- หากต้องการ Playwright E2E: `npm i -D @playwright/test` แล้วเพิ่ม script `test`
- หาก gh ไม่พร้อม: แจ้งและเสนอ `gh auth login`
