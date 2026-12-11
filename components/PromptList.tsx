"use client";

import { useEffect, useMemo, useState } from "react";
import PromptBox from "./PromptBox";
import { embedUrl } from "@/lib/instagram";
import type { PromptItem } from "@/lib/prompts";

type Sort = "new" | "old";

const fmt = (d: string) => d.replaceAll("-", ".");

/** 프롬프트 목록 — 검색 + 최신순/오래된순 + 항목별 토글(기본 모두 닫힘) */
export default function PromptList({ items }: { items: PromptItem[] }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("new");
  const [open, setOpen] = useState<Record<string, boolean>>({});

  // DM 링크(#slug)로 들어오면 그 항목만 열어 둬요.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id && items.some((p) => p.slug === id)) {
      setOpen({ [id]: true });
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }, [items]);

  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    const hit = k
      ? items.filter((p) => [p.title, p.desc, p.body, ...(p.tags ?? [])].join(" ").toLowerCase().includes(k))
      : items;
    return [...hit].sort((a, b) => (sort === "new" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  }, [items, q, sort]);

  return (
    <div>
      {/* 검색 · 정렬 */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative flex-1">
          <span className="sr-only">프롬프트 검색</span>
          <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brown/50" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="프롬프트 단어로 검색 (예: 요리, Seedance)"
            className="field !rounded-full !py-3.5 pl-11"
          />
        </label>
        <div className="flex shrink-0 gap-2" role="group" aria-label="정렬">
          {([["new", "최신순"], ["old", "오래된순"]] as const).map(([v, label]) => (
            <button key={v} type="button" onClick={() => setSort(v)} aria-pressed={sort === v} className={`pick !rounded-full !px-5 ${sort === v ? "pick-on" : ""}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 text-[13px] text-brown/60">
        {q.trim() ? `'${q.trim()}' 검색 결과 ${list.length}개` : `전체 ${list.length}개`}
      </p>

      <div className="mt-6 grid gap-4">
        {list.length === 0 && (
          <div className="rounded-3xl border border-dashed border-brown/25 bg-white/60 p-10 text-center text-[15px] text-brown/75">
            검색 결과가 없어요. 다른 단어로 찾아보세요.
          </div>
        )}
        {list.map((p) => {
          const isOpen = !!open[p.slug];
          const src = p.reel ? embedUrl(p.reel) : null;
          return (
            <article key={p.slug} id={p.slug} className="scroll-mt-28 overflow-hidden rounded-3xl border border-brown/15 bg-white">
              <button
                type="button"
                onClick={() => setOpen((o) => ({ ...o, [p.slug]: !o[p.slug] }))}
                aria-expanded={isOpen}
                aria-controls={`${p.slug}-panel`}
                className="flex w-full items-center gap-4 px-5 py-5 text-left transition-colors hover:bg-butter-pale/50 md:px-8 md:py-6"
              >
                <span className="text-[26px] leading-none md:text-[30px]" aria-hidden>{p.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[19px] font-bold leading-snug text-brown-dark md:text-[22px]">{p.title}</span>
                  <span className="mt-0.5 block text-[12.5px] text-brown/60">{fmt(p.date)}</span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 text-brown transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {isOpen && (
                <div id={`${p.slug}-panel`} className="border-t border-brown/10 px-5 pb-6 pt-5 md:px-8 md:pb-8">
                  <p className="max-w-3xl break-keep text-[15px] leading-relaxed text-brown/80">{p.desc}</p>
                  {p.tags && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                    </div>
                  )}
                  <div className={`mt-6 grid gap-6 md:items-start ${p.reel ? "md:grid-cols-[326px_minmax(0,1fr)]" : ""}`}>
                    {p.reel && (
                      <div className="order-2 min-w-0 md:order-1">
                        {src && (
                          <div className="mx-auto w-full max-w-[326px] overflow-hidden rounded-xl border border-brown/10 bg-paper">
                            <iframe src={src} title={`${p.title} 릴스`} loading="lazy" scrolling="no" className="block w-full border-0" style={{ height: 560 }} allowFullScreen />
                          </div>
                        )}
                        <a href={p.reel} target="_blank" rel="noreferrer" className="mt-3 block text-center text-[13.5px] font-semibold text-brown underline-offset-4 hover:underline">
                          인스타그램에서 릴스 보기 ↗
                        </a>
                      </div>
                    )}
                    {/* 모바일(DM 링크로 들어온 방문자)에선 프롬프트가 먼저 보이게 */}
                    <div className="order-1 min-w-0 md:order-2">
                      {p.parts ? (
                        <div className="grid gap-5">
                          {p.parts.map((part) => (
                            <section key={part.title}>
                              <h3 className="mb-2 text-[16px] font-bold text-brown-dark">{part.title}</h3>
                              <PromptBox text={part.body} height={170} />
                            </section>
                          ))}
                        </div>
                      ) : (
                        <PromptBox text={p.body} height={500} />
                      )}
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
