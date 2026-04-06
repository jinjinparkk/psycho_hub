"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { allQuizData } from "@/data";
import LoadingScreen from "./LoadingScreen";

interface Props {
  slug: string;
}

export default function QuizEngine({ slug }: Props) {
  const router = useRouter();
  const quiz = allQuizData[slug];

  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>(() =>
    Object.fromEntries((quiz?.scoreTypes ?? []).map((t) => [t, 0]))
  );
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = useCallback(
    (optIdx: number) => {
      if (!quiz || selected !== null) return;
      setSelected(optIdx);

      const q = quiz.questions[current];
      const opt = q.options[optIdx];
      const newScores = { ...scores };
      for (const [type, val] of Object.entries(opt.scores)) {
        newScores[type] = (newScores[type] ?? 0) + val;
      }
      setScores(newScores);

      const total = quiz.questions.length;
      setTimeout(() => {
        setSelected(null);
        if (current + 1 >= total) {
          setLoading(true);
          setTimeout(() => {
            const resultType = quiz.calculateResult(newScores);
            localStorage.setItem(
              `quiz_${quiz.slug}_scores`,
              JSON.stringify({ scores: newScores, resultType })
            );
            router.push(`/tests/${quiz.slug}/result/${resultType}`);
          }, 2400);
        } else {
          setCurrent((c) => c + 1);
        }
      }, 400);
    },
    [current, scores, quiz, router, selected]
  );

  if (!quiz) {
    return <div className="text-center py-8 text-gray-400">테스트를 찾을 수 없습니다.</div>;
  }

  if (loading) {
    return <LoadingScreen emoji={quiz.emoji} />;
  }

  const q = quiz.questions[current];
  const total = quiz.questions.length;
  const progress = (current / total) * 100;

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      {/* 진행률 */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>{current + 1} / {total}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="h-2 bg-gradient-to-r from-purple-500 to-pink-400 rounded-full progress-bar"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 상황 설명 */}
      {q.situation && (
        <div className="bg-purple-50 border border-purple-100 rounded-2xl px-4 py-3 mb-5 text-sm text-purple-800 leading-relaxed">
          💬 {q.situation}
        </div>
      )}

      {/* 질문 */}
      <h2 className="text-xl font-bold text-gray-900 mb-5 leading-tight fade-in" key={current}>
        {q.text}
      </h2>

      {/* 선택지 */}
      <div className="flex flex-col gap-3">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            disabled={selected !== null}
            className={`option-card w-full text-left px-5 py-4 rounded-2xl border-2 text-sm font-medium transition-all duration-200 ${
              selected === i
                ? "border-purple-500 bg-purple-50 text-purple-800 scale-[0.98]"
                : selected !== null
                ? "border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed"
                : "border-gray-200 bg-white text-gray-800 hover:border-purple-300 hover:bg-purple-50 cursor-pointer"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
