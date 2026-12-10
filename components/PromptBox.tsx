"use client";

import { useState } from "react";

/** 긴 프롬프트를 고정 높이 박스 안에서 스크롤해 보고, 버튼 한 번으로 통째로 복사해요. */
export default function PromptBox({ text, height = 420 }: { text: string; height?: number }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // 클립보드 권한이 없는 브라우저(인앱 브라우저 등) 대비
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-brown/15 bg-paper">
      <div className="flex items-center justify-between gap-3 border-b border-brown/10 px-4 py-2.5">
        <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brown/65">Prompt · {text.length.toLocaleString()}자</span>
        <button type="button" onClick={copy} className={`${copied ? "btn-yellow" : "btn-primary"} !px-4 !py-2 !text-[13.5px]`} aria-live="polite">
          {copied ? "복사됐어요 ✓" : "프롬프트 복사"}
        </button>
      </div>
      <pre
        className="overflow-y-auto whitespace-pre-wrap break-words px-5 py-4 font-sans text-[14px] leading-relaxed text-brown-dark"
        style={{ height }}
        tabIndex={0}
      >
        {text}
      </pre>
    </div>
  );
}
