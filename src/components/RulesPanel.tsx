"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ALL_RULE_SUMMARY, RULE_TOPICS } from "@/lib/rules";
import type { RuleTopic } from "@/lib/rules";

type Selected = RuleTopic | "all" | null;

export default function RulesPanel() {
  const [selected, setSelected] = useState<Selected>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [selected]);

  const close = () => setSelected(null);
  const isAll = selected === "all";
  const topic = !isAll && selected ? (selected as RuleTopic) : null;

  return (
    <>
      <div className="gem-pedestal p-3">
        <div className="flex items-baseline justify-between px-1">
          <p className="text-sm font-bold text-[#FFD98A]">กฎตลาด</p>
          <span className="flex items-center gap-1 font-pixel text-[8px] text-muted">
            <img src="/sparkle-cross.svg" alt="" aria-hidden="true" className="sparkle h-3.5 w-3.5" />
            RULES
          </span>
        </div>
        <div className="mt-2 flex justify-between px-1">
          {RULE_TOPICS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelected(f)}
              aria-haspopup="dialog"
              aria-label={f.tooltip}
              className="rule-flag group relative flex w-[4.5rem] flex-col items-center rounded-sm"
              style={{ "--flag-glow": f.glow } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded border border-[#FFD98A]/50 bg-[#17101E] px-1.5 py-0.5 text-[10px] font-medium text-[#FFE9B8] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {f.tooltip}
              </span>
              <img src={f.src} alt={f.alt} className="rule-flag-img h-24 w-[4.5rem] [image-rendering:pixelated]" draggable={false} />
              <span className="mt-1 w-[4.5rem] text-center text-[11px] font-medium leading-tight text-[#D8D2EC]">{f.label}</span>
            </button>
          ))}
        </div>
        <ul className="mt-2 space-y-1 border-t border-white/10 px-1 pt-2 text-xs leading-snug text-muted">
          <li>• เว็บไม่รับเงิน ไม่ประกันส่งมอบ</li>
          <li>• ยืนยันใน 30 นาที · ช้า −1 / เกิน 35 นาที −10</li>
          <li>• ห้ามเสนอราคาของตัวเอง</li>
          <li>• ดีลสำเร็จยืนยันครบ ได้ +1 คะแนนทั้งสองฝ่าย</li>
        </ul>
        <button type="button" onClick={() => setSelected("all")} className="btn btn-ghost mt-3 w-full text-xs" aria-haspopup="dialog">
          อ่านกฎเพิ่มเติม
        </button>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rules-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="gem-pedestal max-h-[85vh] w-full max-w-lg overflow-y-auto p-5">
            <div className="flex items-start justify-between gap-3">
              <h2 id="rules-modal-title" className="font-display text-lg font-bold text-[#FFD98A]">
                {isAll ? "กฎตลาดฉบับย่อ" : topic?.title}
              </h2>
              <button ref={closeRef} type="button" onClick={close} aria-label="ปิดหน้าต่างกฎ" className="btn btn-ghost shrink-0 px-3 text-sm">
                ✕ ปิด
              </button>
            </div>
            {isAll ? (
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed marker:text-[#FFB347]">
                {ALL_RULE_SUMMARY.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
            ) : (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-[#FFB347]">
                {topic?.bullets.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
              <Link href="/rules" onClick={close} className="btn btn-primary text-sm">
                อ่านกฎฉบับเต็ม
              </Link>
              <button type="button" onClick={close} className="btn btn-ghost text-sm">
                เข้าใจแล้ว
              </button>
            </div>
            <p className="mt-3 text-[11px] leading-snug text-muted">กด Escape หรือคลิกพื้นที่ด้านนอกเพื่อปิด</p>
          </div>
        </div>
      )}
    </>
  );
}
