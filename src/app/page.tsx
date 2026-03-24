'use client';

import { useState, useCallback, useEffect } from 'react';
import { AppPhase, QuizAnswer, ElementRecommendation, SelectedElement } from '@/lib/types';
import { Branch } from '@/lib/questions';
import Landing from '@/components/Landing';
import QuizContainer from '@/components/quiz/QuizContainer';
import LoadingRecommend from '@/components/quiz/LoadingRecommend';
import RecommendResult from '@/components/quiz/RecommendResult';
import ChatContainer from '@/components/chat/ChatContainer';
import Footer from '@/components/Footer';

const SESSION_KEY = 'element-finder-state';

interface SessionState {
  phase: AppPhase;
  selectedElement: SelectedElement | null;
  recommendations: ElementRecommendation[] | null;
}

function loadSession(): SessionState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveSession(state: SessionState) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
  } catch {}
}

function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {}
}

export default function Home() {
  const [phase, setPhase] = useState<AppPhase>('landing');
  const [selectedElement, setSelectedElement] = useState<SelectedElement | null>(null);
  const [recommendations, setRecommendations] = useState<ElementRecommendation[] | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // 세션 복구
  useEffect(() => {
    const saved = loadSession();
    if (saved) {
      if (saved.phase === 'quiz' || saved.phase === 'recommending') {
        setPhase('landing');
      } else {
        setPhase(saved.phase);
      }
      setSelectedElement(saved.selectedElement);
      setRecommendations(saved.recommendations);
    }
    setHydrated(true);
  }, []);

  // 상태 저장
  useEffect(() => {
    if (!hydrated) return;
    if (phase === 'landing' && !selectedElement) {
      clearSession();
    } else {
      saveSession({ phase, selectedElement, recommendations });
    }
  }, [phase, selectedElement, recommendations, hydrated]);

  const handleStartQuiz = useCallback(() => {
    setPhase('quiz');
  }, []);

  const handleQuizComplete = useCallback(async (answers: QuizAnswer[], branch: Branch) => {
    setPhase('recommending');
    try {
      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers, branch }),
      });
      if (!res.ok) throw new Error('Failed to get recommendations');
      const data = await res.json();
      setRecommendations(data.recommendations);
      setPhase('result');
    } catch {
      alert('추천을 받는 중 오류가 발생했습니다. 다시 시도해주세요.');
      setPhase('quiz');
    }
  }, []);

  const handleSelectElement = useCallback((element: SelectedElement) => {
    setSelectedElement(element);
    setPhase('chat');
  }, []);

  const handleHome = useCallback(() => {
    setPhase('landing');
  }, []);

  const handleFullReset = useCallback(() => {
    setPhase('landing');
    setSelectedElement(null);
    setRecommendations(null);
    clearSession();
  }, []);

  if (!hydrated) return null;

  return (
    <div className="min-h-screen bg-white">
      {phase === 'landing' && (
        <Landing
          onStart={handleStartQuiz}
          previousElement={selectedElement}
          onResume={() => setPhase('chat')}
          onFullReset={selectedElement ? handleFullReset : undefined}
        />
      )}

      {phase === 'quiz' && (
        <QuizContainer onComplete={handleQuizComplete} onHome={handleHome} />
      )}

      {phase === 'recommending' && <LoadingRecommend />}

      {phase === 'result' && recommendations && (
        <RecommendResult
          recommendations={recommendations}
          onSelect={handleSelectElement}
          onRetry={() => setPhase('quiz')}
          onHome={handleHome}
        />
      )}

      {phase === 'chat' && selectedElement && (
        <ChatContainer element={selectedElement} onHome={handleHome} />
      )}

      {phase === 'landing' && <Footer />}
    </div>
  );
}
