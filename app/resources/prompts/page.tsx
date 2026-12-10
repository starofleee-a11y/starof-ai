import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PromptList from "@/components/PromptList";
import { PROMPTS } from "@/lib/prompts";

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
            릴스에서 소개한 프롬프트 원문이에요. 제목을 눌러 열고, 복사 버튼으로 통째로 가져가세요.
          </p>
        </Reveal>

        <div className="mt-12">
          <PromptList items={PROMPTS} />
        </div>
      </section>
    </div>
  );
}
