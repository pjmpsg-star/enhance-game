"use client";

import { useMemo, useState } from "react";

type ImgItem = {
  id: string;
  src: string; // public 기준: "/images/a.png" 처럼
  label?: string;
};

export default function EnhancePage() {
  // ✅ 네가 여기만 바꾸면 됨: 성공 확률 (0 ~ 1)
  const SUCCESS_RATE = 0.5;

  // ✅ 성공 루트(강화 단계) 이미지들: public에 넣고 경로만 적기
  const stages: ImgItem[] = useMemo(
    () => [
      { id: "s1", src: "/stage-1.png", label: "Stage 1" },
      { id: "s2", src: "/stage-2.png", label: "Stage 2" },
      { id: "s3", src: "/stage-3.png", label: "Stage 3" },
      { id: "s4", src: "/stage-4.png", label: "Stage 4" },
      { id: "s5", src: "/stage-5.png", label: "Stage 5" },
      // 필요하면 계속 추가
    ],
    []
  );

  // ✅ 실패했을 때 보여줄(넘어갈) 이미지 1장
  const FAIL_IMAGE: ImgItem = useMemo(
    () => ({ id: "fail", src: "/fail.png", label: "강화 실패" }),
    []
  );

  const [idx, setIdx] = useState(0);
  const [isFail, setIsFail] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [lastResult, setLastResult] = useState<"success" | "fail" | null>(null);

  const current = isFail ? FAIL_IMAGE : stages[Math.min(idx, stages.length - 1)];
  const isDone = !isFail && idx >= stages.length - 1;

  function onEnhance() {
    if (rolling) return;

    // 실패 상태면 다시 1단계로 시작(원하면 이 동작 바꿔도 됨)
    if (isFail) {
      setIsFail(false);
      setIdx(0);
      setLastResult(null);
      return;
    }

    if (isDone) return;

    setRolling(true);

    // 살짝 템포 주기(연출). 필요 없으면 setTimeout 제거 가능
    setTimeout(() => {
      const ok = Math.random() < SUCCESS_RATE;
      if (ok) {
        setIdx((v) => Math.min(v + 1, stages.length - 1));
        setLastResult("success");
      } else {
        setIsFail(true);
        setLastResult("fail");
      }
      setRolling(false);
    }, 350);
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-3xl">
        {/* 상단 정보 */}
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">강화</h1>
            
          </div>

          <div className="text-right text-sm opacity-80">
            {!isFail ? (
              <div>
                
              </div>
            ) : (
              <div>
                상태: <b>실패</b>
              </div>
            )}
            {lastResult && (
              <div className="mt-1">
                결과:{" "}
                <b className={lastResult === "success" ? "text-emerald-300" : "text-rose-300"}>
                  {lastResult === "success" ? "성공" : "실패"}
                </b>
              </div>
            )}
          </div>
        </div>

        {/* 이미지 카드 */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
          <div className="relative aspect-[16/9] w-full max-w-lg mx-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt={current.label ?? "image"}
              className={`h-full w-full object-contain transition duration-300 ${
                rolling ? "scale-[1.01] opacity-80" : "opacity-100"
              }`}
            />
            {/* 하단 그라데이션 */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />

            {/* 라벨 */}
            <div className="absolute left-4 bottom-4">
              <div className="text-sm font-semibold">
                {isFail ? "앙 불랄띠" : `후후후 기모띠 ${idx + 1}`}
              </div>
              <div className="mt-1 text-xs opacity-80">
                {current.src}
              </div>
            </div>
          </div>

          {/* 버튼 영역 */}
          <div className="flex items-center justify-between gap-3 p-4 border-t border-white/10">
            <div className="text-xs opacity-80">
              {isFail
                ? "왜 원수연이랑 라이어 게임을 해야하는데 ㅠㅠㅠ."
                : isDone
                ? "마지막 단계입니다. (더 이상 진행 없음)"
                : "버튼을 눌러 강화 시도!"}
            </div>

            <button
              onClick={onEnhance}
              disabled={rolling || isDone}
              className="rounded-xl border border-white/15 bg-white/10 px-150 py-80 text-sm font-bold transition
                         hover:bg-white/15 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {rolling ? "강화 중..." : isFail ? "다시 시작" : isDone ? "완료" : "강화!"}
            </button>
          </div>
        </div>

        {/* 간단 안내 */}
        
      </div>
    </main>
  );
}
