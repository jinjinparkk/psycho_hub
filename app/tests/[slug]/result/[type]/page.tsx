"use client";

import { useState } from "react";
import { notFound, useParams } from "next/navigation";
import { allQuizData } from "@/data";
import ResultCard from "@/components/ResultCard";
import AdSlot from "@/components/AdSlot";
import Link from "next/link";

export default function ResultPage() {
  const params = useParams();
  const slug = params.slug as string;
  const type = params.type as string;

  const quiz = allQuizData[slug];
  const result = quiz?.results[type];

  // localStorage는 클라이언트에서만 접근 가능 → lazy initializer로 초기화
  const [scores] = useState<Record<string, number>>(() => {
    if (typeof window === "undefined") return {};
    const saved = localStorage.getItem(`quiz_${slug}_scores`);
    if (!saved) return {};
    try {
      return JSON.parse(saved).scores ?? {};
    } catch {
      return {};
    }
  });

  if (!quiz || !result) {
    notFound();
  }

  return (
    <main className="max-w-lg mx-auto px-4 py-8">
      {/* 결과 상단 광고 */}
      <AdSlot slot="9876543210" format="auto" className="mb-6" label="결과 상단 광고" />

      <ResultCard
        result={result}
        quizSlug={slug}
        quizTitle={quiz.title}
        scores={scores}
      />

      {/* 결과 하단 광고 */}
      <AdSlot slot="1122334455" format="rectangle" className="mt-8" label="결과 하단 광고" />

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500 mb-3">다른 테스트도 해보세요!</p>
        <Link
          href="/tests"
          className="inline-block bg-purple-100 text-purple-700 px-5 py-3 rounded-2xl font-semibold text-sm hover:bg-purple-200 transition"
        >
          테스트 목록 보기 →
        </Link>
      </div>
    </main>
  );
}
