'use client';

import { ElementRecommendation, SelectedElement } from '@/lib/types';

interface RecommendResultProps {
  recommendations: ElementRecommendation[];
  onSelect: (element: SelectedElement) => void;
  onRetry: () => void;
  onHome: () => void;
}

const RANK_STYLES = [
  { badge: '1위 추천', border: 'border-[#FFD700]', bg: 'bg-[#FFFDF0]', accent: '#DAA520' },
  { badge: '2위 추천', border: 'border-[#C0C0C0]', bg: 'bg-[#FAFAFA]', accent: '#808080' },
  { badge: '3위 추천', border: 'border-[#CD7F32]', bg: 'bg-[#FFF8F0]', accent: '#CD7F32' },
];

export default function RecommendResult({ recommendations, onSelect, onRetry, onHome }: RecommendResultProps) {
  return (
    <div className="min-h-dvh flex flex-col py-6 px-4">
      {/* 헤더 */}
      <div className="max-w-lg mx-auto w-full">
        <button
          onClick={onHome}
          className="flex items-center gap-1.5 text-sm text-[#525252] font-light transition-colors hover:text-[#5B8DEF] mb-4"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
            <path d="M8 2L2 7.5V14h4.5v-3.5h3V14H14V7.5L8 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          </svg>
          처음으로
        </button>
      </div>

      <div className="max-w-lg mx-auto w-full flex-1 flex flex-col">
        <div className="text-center mb-6 animate-slide-up">
          <h2 className="text-xl font-medium text-[#171717]">
            너에게 어울리는 원소 TOP 3
          </h2>
          <p className="text-sm text-[#525252] font-light mt-1">
            하나를 선택하면 대화하며 더 알아볼 수 있어요!
          </p>
        </div>

        <div className="space-y-4 flex-1">
          {recommendations.map((rec, i) => {
            const style = RANK_STYLES[i] || RANK_STYLES[2];
            return (
              <button
                key={rec.rank}
                onClick={() => onSelect({
                  symbol: rec.symbol,
                  name: rec.name,
                  atomicNumber: rec.atomicNumber,
                })}
                className={`w-full text-left p-5 rounded-2xl border-2 ${style.border} ${style.bg} transition-all hover:shadow-lg active:scale-[0.98] animate-slide-up`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  {/* 원소 기호 */}
                  <div
                    className="shrink-0 w-16 h-16 rounded-xl flex flex-col items-center justify-center text-white shadow-sm"
                    style={{ backgroundColor: style.accent }}
                  >
                    <span className="text-[10px] font-light">{rec.atomicNumber}</span>
                    <span className="text-xl font-bold leading-tight">{rec.symbol}</span>
                    <span className="text-[9px] font-light">{rec.name}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium" style={{ color: style.accent }}>
                        {style.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-medium text-[#171717] mb-1">
                      {rec.name} ({rec.symbol})
                    </h3>
                    <p className="text-sm text-[#525252] font-light leading-relaxed">
                      {rec.reason}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={onRetry}
          className="mt-6 mx-auto flex items-center gap-1 text-xs text-[#a3a3a3] font-light hover:text-[#5B8DEF] transition-colors"
        >
          다시 추천받기
        </button>
      </div>
    </div>
  );
}
