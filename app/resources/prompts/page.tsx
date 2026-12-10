import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PromptBox from "@/components/PromptBox";
import { PROMPTS } from "@/lib/prompts";
import { embedUrl } from "@/lib/instagram";

export const metadata: Metadata = {
  title: "프롬프트 · 자료",
  description: "릴스에서 소개한 프롬프트 원문. 복사해서 바로 쓰세요.",
};

export default function PromptsPage() {
  return (
    <div className="glow-bg">
      <section className="wrap pb-24 pt-36 md:pb-32 md:pt-44">
        <Reveal>
          <Link href="/resources" className="text-[13.5px] font-semibold text-brown/70 underline-offset-4 hover:underline">← 자료</Link>
          <p className="eyebrow mt-6">Prompts</p>
          <h1 className="h-display mt-4 text-[38px] md:text-[56px]">프롬프트</h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-brown/90">
            릴스에서 소개한 프롬프트 원문이에요. 복사 버튼으로 통째로 가져가세요.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8">
          {PROMPTS.map((p) => {
            const src = p.reel ? embedUrl(p.reel) : null;
            return (
              <Reveal key={p.slug}>
                <article id={p.slug} className="scroll-mt-28 rounded-3xl border border-brown/15 bg-white p-5 md:p-8">
                  <h2 className="text-[22px] font-bold leading-snug text-brown-dark md:text-[26px]">{p.title}</h2>
                  <p className="mt-2 max-w-3xl break-keep text-[15px] leading-relaxed text-brown/80">{p.desc}</p>
                  {p.tags && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                    </div>
                  )}

                  <div className="mt-6 grid gap-6 md:grid-cols-[326px_minmax(0,1fr)] md:items-start">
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
                      <PromptBox text={p.body} height={500} />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
