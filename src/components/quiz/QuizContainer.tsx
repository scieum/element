'use client';

import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { BRANCH_QUESTION, branchFromAnswer, getQuestionsForBranch, Branch } from '@/lib/questions';
import { QuizAnswer } from '@/lib/types';

interface QuizContainerProps {
  onComplete: (answers: QuizAnswer[], branch: Branch) => void;
  onHome: () => void;
}

export default function QuizContainer({ onComplete, onHome }: QuizContainerProps) {
  const [branch, setBranch] = useState<Branch | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const questions = branch ? getQuestionsForBranch(branch) : [];
  const isBranchStep = branch === null;
  const currentQuestion = isBranchStep ? BRANCH_QUESTION : questions[currentIndex];
  const total = 1 + (questions.length); // 분기 질문 + 세부 질문
  const currentStep = isBranchStep ? 1 : 2 + currentIndex;
  const progress = ((currentStep - 1) / total) * 100;

  useEffect(() => {
    if (showCustomInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showCustomInput]);

  const handleSelect = (option: string) => {
    if (isBranchStep) {
      const b = branchFromAnswer(option);
      setBranch(b);
      setAnswers([{ questionId: 0, answer: option }]);
      setCurrentIndex(0);
    } else {
      const newAnswers = [...answers, { questionId: currentQuestion.id, answer: option }];
      setAnswers(newAnswers);

      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        onComplete(newAnswers, branch!);
      }
    }
    setShowCustomInput(false);
    setCustomInput('');
  };

  const handleCustomSubmit = () => {
    if (!customInput.trim()) return;
    handleSelect(customInput.trim());
  };

  const handleCustomKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCustomSubmit();
    }
  };

  const handleBack = () => {
    setShowCustomInput(false);
    setCustomInput('');

    if (!isBranchStep && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setAnswers(answers.slice(0, -1));
    } else if (!isBranchStep && currentIndex === 0) {
      // 분기 질문으로 돌아가기
      setBranch(null);
      setAnswers([]);
      setCurrentIndex(0);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col">
      {/* 헤더 */}
      <div className="sticky top-0 z-10 bg-white border-b border-[#e5e5e5]">
        <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-2">
          <button
            onClick={onHome}
            className="flex items-center gap-1.5 text-sm text-[#525252] font-light transition-colors hover:text-[#5B8DEF]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
              <path d="M8 2L2 7.5V14h4.5v-3.5h3V14H14V7.5L8 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
            처음으로
          </button>
          <span className="text-xs text-[#a3a3a3] font-light">{currentStep} / {total}</span>
        </div>
        {/* 프로그레스 바 */}
        <div className="h-1 bg-[#f0f0f0]">
          <div
            className="h-full bg-[#5B8DEF] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 질문 영역 */}
      <div className="flex-1 flex flex-col justify-center max-w-lg mx-auto w-full px-4 py-8">
        <div className="animate-slide-up" key={`${branch}-${currentIndex}`}>
          <div className="text-center mb-8">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#5B8DEF]/10 text-[#5B8DEF] font-medium text-sm mb-3">
              Q{currentStep}
            </span>
            <h2 className="text-lg font-medium text-[#171717] leading-relaxed">
              {currentQuestion.question}
            </h2>
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleSelect(option)}
                className="w-full text-left px-5 py-4 rounded-xl border-2 border-[#e5e5e5] text-sm font-light text-[#171717] transition-all hover:border-[#5B8DEF] hover:bg-[#F0F5FF] hover:shadow-sm active:scale-[0.98]"
              >
                {option}
              </button>
            ))}

            {/* 주관식 입력 토글 */}
            {!showCustomInput ? (
              <button
                onClick={() => setShowCustomInput(true)}
                className="w-full text-center px-5 py-3 rounded-xl border-2 border-dashed border-[#d4d4d4] text-sm font-light text-[#a3a3a3] transition-all hover:border-[#5B8DEF] hover:text-[#5B8DEF]"
              >
                직접 입력하기
              </button>
            ) : (
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={customInput}
                  onChange={e => setCustomInput(e.target.value)}
                  onKeyDown={handleCustomKeyDown}
                  placeholder="나만의 답변을 입력하세요..."
                  className="flex-1 px-4 py-3 rounded-xl border-2 border-[#5B8DEF] text-sm font-light text-[#171717] placeholder:text-[#a3a3a3] focus:outline-none focus:ring-1 focus:ring-[#5B8DEF]"
                />
                <button
                  onClick={handleCustomSubmit}
                  disabled={!customInput.trim()}
                  className="px-4 py-3 rounded-xl bg-[#5B8DEF] text-white text-sm font-medium transition-all hover:bg-[#4A7DE0] disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                >
                  확인
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 뒤로가기 */}
        {(!isBranchStep) && (
          <button
            onClick={handleBack}
            className="mt-6 mx-auto flex items-center gap-1 text-xs text-[#a3a3a3] font-light hover:text-[#5B8DEF] transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M8.75 3.5L5.25 7l3.5 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            이전 질문으로
          </button>
        )}
      </div>
    </div>
  );
}
