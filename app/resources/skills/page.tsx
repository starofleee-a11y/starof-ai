import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "스킬 · 자료",
  description: "Star of AI가 만든 클로드 코드 스킬 모음 (준비 중).",
};

export default function SkillsPage() {
  return (
    <div className="glow-bg">
      <section className="wrap pb-24 pt-36 md:pb-32 md:pt-44">
        <Reveal>
          <Link href="/resources" className="text-[13.5px] font-semibold text-brown/70 underline-offset-4 hover:underline">← 자료</Link>
          <p className="eyebrow mt-6">Skills</p>
          <h1 className="h-display mt-4 text-[38px] md:text-[56px]">스킬</h1>
        </Reveal>
        <Reveal delay={70}>
          <div className="mt-14 rounded-3xl border border-dashed border-brown/25 bg-white/60 p-10 text-center md:p-14">
            <p className="text-[20px] font-bold text-brown-dark">준비 중이에요</p>
            <p className="mt-2 text-[15px] text-brown/75">클로드 코드 스킬을 곧 이곳에 올릴게요.</p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
