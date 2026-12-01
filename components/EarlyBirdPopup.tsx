"use client";
import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Modal from "./Modal";
import { STUDY } from "@/lib/study";
import { openApply } from "@/lib/apply";

const END = new Date(STUDY.earlyBirdEndsAt).getTime(); // 12/1(화) 자정 KST — 방문자 기기 시간대와 상관없이 같은 시각
const SEEN_KEY = "eb-popup-seen"; // 같은 방문(탭) 안에서는 한 번만 띄워요
const SKIP = ["/checkout", "/refund"];

const pad = (n: number) => String(n).padStart(2, "0");
const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

/** 사이트에 들어오자마자 뜨는 얼리버드 마감 카운트다운 팝업. 마감 시각이 지나면 더 이상 안 떠요. */
export default function EarlyBirdPopup() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(END - Date.now());

  useEffect(() => {
    if (Date.now() >= END) return;
    if (SKIP.some((p) => pathname?.startsWith(p))) return;
    if (new URLSearchParams(window.location.search).get("apply")) return; // 신청 팝업이 바로 열리는 링크면 겹치지 않게
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    setOpen(true);
    // 처음 한 번만 판단하면 돼요
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setInterval(() => {
      const ms = END - Date.now();
      setLeft(ms);
      if (ms <= 0) setOpen(false);
    }, 1000);
    return () => clearInterval(t);
  }, [open]);

  const close = useCallback(() => setOpen(false), []);
  const apply = () => {
    setOpen(false);
    if (pathname === "/study") openApply("study");
    else router.push("/study?apply=1");
  };

  const s = Math.max(0, Math.floor(left / 1000));
  const units = [
    { v: Math.floor(s / 3600), l: "시간" },
    { v: Math.floor((s % 3600) / 60), l: "분" },
    { v: s % 60, l: "초" },
  ];

  return (
    <Modal open={open} onClose={close} label="3기 얼리버드 마감 안내">
      <div className="mx-auto max-w-[460px] text-center">
        <p className="eyebrow">Early Bird · D-Day</p>
        <p className="mt-3 text-[24px] font-bold leading-snug text-brown-dark sm:text-[28px]">
          3기 얼리버드 특가,
          <br />
          오늘 {STUDY.earlyBirdDeadline} 자정 마감
        </p>
        <p className="mt-2 text-[14px] text-brown/75">{STUDY.cohort} · {STUDY.dateLabel} 진행</p>

        <div className="mt-6 flex items-start justify-center gap-2 sm:gap-3" aria-live="off">
          {units.map((u, i) => (
            <div key={u.l} className="flex items-start gap-2 sm:gap-3">
              <div className="w-[78px] rounded-2xl bg-brown-dark py-3 sm:w-[92px]">
                <p className="text-[34px] font-extrabold tabular-nums leading-none text-butter sm:text-[40px]">{pad(u.v)}</p>
                <p className="mt-1.5 text-[12px] font-semibold text-butter-pale/80">{u.l}</p>
              </div>
              {i < units.length - 1 && <span className="pt-3 text-[28px] font-bold text-brown/40">:</span>}
            </div>
          ))}
        </div>

        <p className="mt-6 text-[16px] text-brown-dark">
          <s className="text-brown/50">{won(STUDY.listPrice)}</s> <b className="font-extrabold">→ {won(STUDY.price)}</b>
          <span className="text-brown/75"> · {STUDY.people} 소수 정원</span>
        </p>

        <button type="button" onClick={apply} className="btn-yellow mt-5 w-full !py-4 text-[16px] font-bold">
          얼리버드로 3기 신청하기
        </button>
        <button type="button" onClick={close} className="mt-3 text-[13px] text-brown/60 underline-offset-2 hover:underline">
          다음에 볼게요
        </button>
      </div>
    </Modal>
  );
}
