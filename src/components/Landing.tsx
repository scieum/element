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
    <div className="min-h-dvh flex flex-col relative">
      {/* 상단 콘텐츠 영역 */}
      <div className="relative z-10 flex-1 flex flex-col justify-start pt-12 pb-8 px-4">
        <div className="max-w-lg w-full mx-auto animate-slide-up">
          {/* 헤더 */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#171717] mb-3">
              너의 원소는?
            </h1>
            <p className="text-sm text-[#525252] font-light leading-relaxed">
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
            className="w-full py-4 rounded-xl bg-[#5B8DEF] text-white text-base font-medium transition-all hover:bg-[#4A7DE0] hover:shadow-lg active:scale-[0.98]"
          >
            원소 추천 받으러 가기
          </button>

          {/* 안내 */}
          <div className="mt-4 rounded-xl bg-white/80 backdrop-blur-sm p-3 text-xs text-[#737373] font-light">
            <div className="flex gap-4 justify-center">
              <div className="text-center">
                10가지 질문
              </div>
              <div className="text-[#5B8DEF]">→</div>
              <div className="text-center">
                원소 추천
              </div>
              <div className="text-[#5B8DEF]">→</div>
              <div className="text-center">
                정보 탐색
              </div>
            </div>
          </div>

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

      {/* 배경 이미지 + 그라데이션 (하단 고정) */}
      <div className="relative w-full mt-auto">
        {/* 흰색→투명 그라데이션 오버레이 */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, white 0%, rgba(255,255,255,0.85) 20%, rgba(255,255,255,0.3) 50%, transparent 75%)',
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/intro.png"
          alt="주기율표 원소 인포그래픽"
          className="w-full h-auto block"
        />
      </div>
    </div>
  );
}
