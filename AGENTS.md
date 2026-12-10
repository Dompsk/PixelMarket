<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Pixel Market dev-server rules (ถาวร)

- ใช้ dev server ที่กำลังทำงานอยู่ที่ http://localhost:3000 ต่อไป อย่ารัน `npm run dev` ซ้ำถ้า server นี้ยังตอบสนอง
- ก่อนเปิด dev server ให้ตรวจ `http://localhost:3000` หรือเช็ก process ที่ใช้พอร์ต 3000 ก่อนเสมอ
- ถ้าเว็บเปิดได้แล้ว ให้ใช้ browser เดิมสำหรับตรวจหน้าเว็บและดูผลหลังแก้ ไม่เปิด Terminal ใหม่เพื่อสตาร์ต server
- หลังแก้โค้ด ให้รอ hot reload แล้ว refresh/revisit หน้าเดิม ตรวจผลจาก server ที่เปิดอยู่
- ห้ามปิดหรือหยุด dev server ที่ผู้ใช้เปิดไว้
- ถ้า server เดิมหยุดจริงหรือเข้าไม่ได้ ให้แจ้งก่อนเริ่มใหม่ และสตาร์ตเพียงครั้งเดียวใน terminal/session ที่คงอยู่
- เมื่อฟีเจอร์เสร็จและตรวจผ่านแล้ว ให้ merge branch ฟีเจอร์กลับเข้า `dev` ได้เอง หากการเปลี่ยนแปลงเหมาะสม ไม่มี conflict และไม่มีความเสี่ยงต่อข้อมูลหรือฟังก์ชันเดิม จากนั้น push `dev` ขึ้น GitHub
- ห้าม merge เข้า `main` หรือ deploy production เอง ให้หยุดหลัง merge เข้า `dev` และรายงาน branch, commit, ผลตรวจ และสิ่งที่เปลี่ยนแปลง
