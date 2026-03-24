'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useState, useEffect, useRef, useMemo } from 'react';
import { SelectedElement } from '@/lib/types';
import { parseAIResponse } from '@/lib/parse-ai-response';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import SuggestButtons from './SuggestButtons';

interface ChatContainerProps {
  element: SelectedElement;
  onHome: () => void;
}

export default function ChatContainer({ element, onHome }: ChatContainerProps) {
  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initRef = useRef(false);

  const transport = useMemo(() => new DefaultChatTransport({
    api: '/api/chat',
    body: {
      elementName: element.name,
      elementSymbol: element.symbol,
      atomicNumber: element.atomicNumber,
    },
  }), [element.name, element.symbol, element.atomicNumber]);

  const { messages, sendMessage, regenerate, status, error } = useChat({
    transport,
    onFinish() {
      // 첫 응답 후 제안 버튼 표시
    },
    onError() {},
  });

  const isLoading = status === 'submitted' || status === 'streaming';

  // 자동 시작
  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;
    sendMessage({
      text: `"${element.name}(${element.symbol})" 원소에 대해 알려주세요.`,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 자동 스크롤
  useEffect(() => {
    if (messages.length > 2) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSubmit = () => {
    if (!input.trim() || isLoading) return;
    setShowSuggestions(false);
    sendMessage({ text: input });
    setInput('');
  };

  const handleSuggestionSelect = (text: string) => {
    if (isLoading) return;
    setShowSuggestions(false);
    sendMessage({ text });
  };

  const getCleanText = (parts: Array<{ type: string; text?: string }>) => {
    const raw = parts.filter(p => p.type === 'text').map(p => p.text ?? '').join('');
    return parseAIResponse(raw).cleanText;
  };

  // 첫 번째 메시지(자동 전송) 이후만 표시
  const displayMessages = useMemo(() => messages.filter((_, i) => i > 0), [messages]);

  return (
    <div className="h-dvh flex flex-col max-w-2xl mx-auto">
      {/* 헤더 */}
      <div className="sticky top-0 z-10 bg-white border-b border-[#e5e5e5]">
        <div className="flex items-center justify-between px-4 py-2.5">
          <button
            onClick={onHome}
            className="flex items-center gap-1.5 text-sm text-[#525252] font-light transition-colors hover:text-[#5B8DEF]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
              <path d="M8 2L2 7.5V14h4.5v-3.5h3V14H14V7.5L8 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
            처음으로
          </button>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-md bg-[#5B8DEF] text-white flex items-center justify-center text-xs font-bold">
              {element.symbol}
            </span>
            <span className="text-xs text-[#a3a3a3] font-light">
              {element.name} · 원자번호 {element.atomicNumber}
            </span>
          </div>
        </div>
      </div>

      {/* 메시지 영역 */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {displayMessages.map((msg) => (
          <MessageBubble
            key={msg.id}
            role={msg.role as 'user' | 'assistant'}
            content={getCleanText(msg.parts as Array<{ type: string; text?: string }>)}
          />
        ))}

        {isLoading && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-[#f5f5f5] rounded-2xl rounded-bl-md px-4 py-3 text-sm text-[#a3a3a3]">
              답변을 준비하고 있어요...
            </div>
          </div>
        )}

        {error && (
          <div className="flex justify-center">
            <div className="bg-red-50 text-red-600 rounded-lg px-4 py-2 text-sm">
              오류가 발생했습니다.
              <button onClick={() => regenerate()} className="ml-2 underline">
                재시도
              </button>
            </div>
          </div>
        )}

        {/* 제안 버튼 - 첫 AI 응답 이후 표시 */}
        {!isLoading && showSuggestions && displayMessages.length >= 1 && (
          <SuggestButtons
            elementName={element.name}
            onSelect={handleSuggestionSelect}
            disabled={isLoading}
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 입력 */}
      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        disabled={isLoading}
      />
    </div>
  );
}
