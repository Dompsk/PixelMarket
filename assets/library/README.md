# Pixel Market — Asset Reference Library

คลังภาพอ้างอิงสำหรับออกแบบรอบถัดไป (เก็บวันที่ 2026-12-10)
โฟลเดอร์นี้ **ไม่ใช่** ของที่เว็บโหลดใช้โดยตรง เป็นแหล่งหยิบไปปรับ/ออกแบบต่อ
ไฟล์ต้นฉบับทุกชุดเก็บไว้ใน `_originals/` เพื่อตรวจสอบที่มาและ license ซ้ำได้

> หมายเหตุสำคัญ: ชุดที่ license แบบ **CC-BY** ต้องใส่เครดิตตามที่ระบุในตารางก่อนนำไปใช้ในงานที่เผยแพร่
> ชุด CC0 ใช้ได้ฟรีไม่ต้องขออนุญาต แต่อย่าลืมตรวจ license ที่หน้าแหล่งต้นทางอีกครั้งก่อนใช้งานจริง

## แคตตาล็อก

| โฟลเดอร์ | เนื้อหา | จำนวน | License | ผู้สร้าง | แหล่งต้นทาง |
|---|---|---|---|---|---|
| `rpg-icons-496/` | ไอคอน RPG แยกไฟล์ PNG รายชิ้น: เกราะ/เสื้อผ้า/รองเท้า (A_), หมวก (C_), กระดูก/ทอง (E_), ไอเทม อัญมณี ยา (I_), โพชั่น (P_), อาวุธ (S_, W_) | 496 ไฟล์ | CC0 | ชุมชน OGA (ชุด 420 + expansions) | https://opengameart.org/content/496-pixel-art-icons-for-medievalfantasy-rpg |
| `weapons-fantasy/` | อาวุธแฟนตาซีประดับเยอะ (หอก ขวาน โล่) เป็นชีทภาพเดียว `Sheet.png` | 1 ไฟล์ | CC0 | ScratchIO | https://opengameart.org/content/fantasy-weapons-and-shields |
| `weapons-forest/` | อาวุธธีมป่า (ดาบ ขวาน ไม้เท้า กริช เคียว) เป็นชีทแนวนอน 280×50 | 1 ไฟล์ | CC0 | ScratchIO | https://opengameart.org/content/forest-weapons-pixel-art |
| `weapons-16x16/` | อาวุธ 16×16 หลายชนิด แยกตามวัสดุ เหล็ก/เหล็กกล้า/ทองแดง/ทอง (`iron/steel/bronze/gold-weapons.png`) | 5 ไฟล์ | CC0 | ผู้สร้างบน OpenGameArt (ดูหน้าแหล่ง) | https://opengameart.org/content/16x16-weapon-rpg-icons |
| `magic-spells/` | เอฟเฟกต์เวทพิกเซล: Fireball, Ice Lance, Arcane Bolt, Magic Orb, Shield ฯลฯ (โฟลเดอร์ `PNG Files/`) | 22 ไฟล์ | CC0 | ผู้สร้างบน OpenGameArt (โปรเจกต์ Dungeon Delve) | https://opengameart.org/content/pixel-art-spells |
| `magic-props/` | พร็อพเวทมนตร์: โพชั่น คริสตัล ลูกแก้ว คทา หนังสือ มงกุฎ แหวน เทียน หมวกพ่อมด ดาวประกาย | 32 ไฟล์ | **CC-BY 3.0** | **peony** | https://opengameart.org/content/magic-pixel-art |
| `kenney-roguelike/` | Roguelike/RPG Pack ของ Kenney: ชีทไทล์ 16×16 (เมือง บ้าน ต้นไม้ เฟอร์นิเจอร์ UI) `roguelikeSheet_transparent.png` + ภาพตัวอย่างและไฟล์แผนที่ตัวอย่าง | 11 ไฟล์ | CC0 | Kenney | https://kenney.nl/assets/roguelike-rpg-pack |

## วิธีใช้ต่อใน Pixel Market (ไอเดียที่บันทึกไว้)

- `rpg-icons-496` — แทน placeholder การ์ดสินค้าให้ตรงหมวด (อาวุธ I_/S_/W_, โพชั่น P_, อัญมณี I_) เป็นรายไฟล์พร้อมใช้ ไม่ต้องตัดชีท
- `weapons-*` — ภาพสินค้าหมวดอาวุธ/ไอเทมแรร์ ต้องตัดแบ่งชีทก่อน (ใช้เครื่องมือตัดสไปรท์ตามขนาดช่องที่เห็นในภาพ)
- `magic-spells` — เอฟเฟกต์ตอนชนะประมูล/ปิดดีล และการ์ดไอเทมสายเวท
- `magic-props` — ตกแต่งหน้าแรก/ฉากตลาด (คริสตัล เทียน มงกุฎ) **ต้องเครดิต peony (CC-BY 3.0)** เมื่อเผยแพร่
- `kenney-roguelike` — อ้างอิงฉากเมือง/ปราสาทและองค์ประกอบพื้นหลัง ต้องตัดชีท 16×16 เอง

## เพิ่มเติม: Roblox — Anime Pixel Legends (อ้างอิงเท่านั้น ห้ามใช้เผยแพร่จริง)

โฟลเดอร์ `roblox-anime-pixel-legends/` — ภาพปกเกม 3 ภาพ และไอคอน Game Pass ในร้านค้าเกม 7 ชิ้น
(ข้ามแอนิเมชันอัญเชิญ, ความเร็ว 2 เท่า, ม้วนตราสัญลักษณ์, VIP, ดรอป 2 เท่า, กระเป๋าใหญ่, พื้นที่สัตว์เลี้ยง)
ดึงจากหน้าเกม https://www.roblox.com/th/games/127888232241302/Anime-Pixel-Legends เมื่อ 2026-12-10
ลิขสิทธิ์เป็นของ FairsGames/Roblox ใช้ศึกษาและวาดใหม่เป็นแรงบันดาลใจเท่านั้น ดูรายละเอียดในโฟลเดอร์ย่อย

## แหล่งที่ตรวจแล้วแต่ไม่ได้เก็บเข้าไลบรารี

- itch.io ชุดอื่นบางชุดห้ามแจกจ่าย/ใช้เชิงพาณิชย์ (เช่น Fantasy Pixel Art Weapon Icons ของ TheSquawkyRaven: ใช้ได้เฉพาะส่วนตัว ห้ามเผยแพร่ต่อ) — ไม่ได้นำเข้า
- ภาพสต็อกที่มีลายน้ำ (เช่น Adobe Stock) ไม่ได้นำเข้า ให้ใช้เฉพาะงานที่เราวาด/สร้างเองหรือ asset ที่ license เปิดตามตารางด้านบน
