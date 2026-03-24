'use client';

export default function LoadingRecommend() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-4">
      <div className="text-center animate-fade-in">
        <div className="relative w-20 h-20 mx-auto mb-6">
          {/* 원자 궤도 애니메이션 */}
          <div className="absolute inset-0 rounded-full border-2 border-[#5B8DEF]/30 animate-spin" style={{ animationDuration: '3s' }} />
          <div className="absolute inset-1 rounded-full border-2 border-[#5B8DEF]/20 animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="w-4 h-4 rounded-full bg-[#5B8DEF]" />
          </div>
        </div>
        <h3 className="text-lg font-medium text-[#171717] mb-2">
          원소를 분석하고 있어요
        </h3>
        <p className="text-sm text-[#525252] font-light">
          답변을 바탕으로 어울리는 원소를 찾는 중...
        </p>
      </div>
    </div>
  );
}
