'use client';

import { SelectedElement } from '@/lib/types';

interface LandingProps {
  onStart: () => void;
  previousElement?: SelectedElement | null;
  onResume?: () => void;
  onFullReset?: () => void;
}

export default function Landing({ onStart, previousElement, onResume, onFullReset }: LandingProps) {
  return (
    <div className="h-dvh relative overflow-hidden">
      {/* 배경 이미지 (하단 정렬) */}
      <div className="absolute bottom-0 left-0 right-0 z-0">
        {/* 흰색→투명 그라데이션 오버레이 */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, white 0%, rgba(255,255,255,0.7) 10%, rgba(255,255,255,0.2) 25%, transparent 45%)',
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/intro.png"
          alt="주기율표 원소 인포그래픽"
          className="w-full h-auto block"
        />
      </div>

      {/* 상단 콘텐츠 영역 */}
      <div className="relative z-10 flex flex-col justify-center pt-14 sm:pt-20 pb-4 px-4">
        <div className="max-w-lg w-full mx-auto animate-slide-up">
          {/* 헤더 */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#171717] mb-3">
              너의 원소는?
            </h1>
            <p className="text-base sm:text-lg text-[#525252] font-light leading-relaxed">
              주기율표 인포그래픽을 만들어야 하는데<br />
              어떤 원소를 골라야 할지 모르겠다면?<br />
              10가지 질문에 답하고, 나에게 딱 맞는 원소를 추천받아보세요!
            </p>
          </div>

          {/* 이전 원소로 계속하기 */}
          {previousElement && onResume && (
            <button
              onClick={onResume}
              className="w-full flex items-center gap-3 p-3 mb-4 rounded-xl border-2 border-[#5B8DEF] bg-[#F0F5FF] text-left transition-all hover:shadow-md active:scale-[0.98]"
            >
              <span className="text-2xl shrink-0 w-10 h-10 rounded-full bg-[#5B8DEF] text-white flex items-center justify-center font-bold text-sm">
                {previousElement.symbol}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#5B8DEF] font-medium">이전 원소로 계속 대화하기</p>
                <p className="text-sm text-[#171717] font-medium truncate">
                  {previousElement.name} ({previousElement.symbol})
                </p>
              </div>
              <span className="text-[#5B8DEF] text-lg shrink-0">→</span>
            </button>
          )}

          {/* 시작 버튼 */}
          <button
            onClick={onStart}
            className="max-w-xs w-full mx-auto block py-3 rounded-xl bg-[#333333] text-white text-base font-medium transition-all hover:bg-[#444444] hover:shadow-lg active:scale-[0.98]"
          >
            원소 추천 받으러 가기
          </button>

          {/* 초기화 */}
          {previousElement && onFullReset && (
            <button
              onClick={onFullReset}
              className="mt-3 text-xs text-[#a3a3a3] font-light mx-auto block hover:text-[#5B8DEF] transition-colors"
            >
              이전 기록 초기화
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
