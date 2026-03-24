'use client';

interface SuggestButtonsProps {
  elementName: string;
  onSelect: (text: string) => void;
  disabled?: boolean;
}

export default function SuggestButtons({ elementName, onSelect, disabled }: SuggestButtonsProps) {
  const suggestions = [
    `${elementName}은(는) 실생활에서 어디에 사용되나요?`,
    `${elementName}의 재미있는 사실을 알려주세요`,
    `${elementName}과(와) 관련된 직업은 뭐가 있나요?`,
    `인포그래픽에 넣으면 좋을 내용을 추천해주세요`,
  ];

  return (
    <div className="animate-slide-up px-4 py-2">
      <p className="text-xs text-[#a3a3a3] font-light mb-2">이런 것도 물어볼 수 있어요</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((text, i) => (
          <button
            key={i}
            onClick={() => onSelect(text)}
            disabled={disabled}
            className="px-3 py-1.5 text-xs rounded-full border border-[#5B8DEF] text-[#5B8DEF] font-light transition-all hover:bg-[#5B8DEF] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
