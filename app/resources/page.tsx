import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { RESOURCE_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "자료",
  description: "Star of AI가 릴스·카드뉴스에서 소개한 프롬프트와 클로드 코드 스킬을 모아 둔 자료실.",
};

/** 자료 허브 — 하위 페이지(프롬프트·스킬)로 보내는 카드 두 장 */
export default function ResourcesPage() {
  return (
    <div className="glow-bg">
      <section className="wrap pb-24 pt-36 md:pb-32 md:pt-44">
        <Reveal>
          <p className="eyebrow">Resources</p>
          <h1 className="h-display mt-4 text-[38px] md:text-[56px]">자료</h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-brown/90">
            릴스와 카드뉴스에서 소개한 프롬프트와 스킬을 한곳에 모았어요. 복사해서 바로 써 보세요.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {RESOURCE_LINKS.map((r, i) => (
            <Reveal key={r.href} delay={i * 70}>
              <Link href={r.href} className="group block h-full rounded-3xl border border-brown/15 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brown/40 md:p-8">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-[22px] font-bold text-brown-dark">{r.label}</span>
                  <span className="font-serif text-[15px] italic text-olive">{r.en}</span>
                </span>
                <span className="mt-2 block text-[15px] leading-relaxed text-brown/80">{r.desc}</span>
                <span className="mt-6 inline-block text-[14px] font-semibold text-brown underline-offset-4 group-hover:underline">보러 가기 →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
