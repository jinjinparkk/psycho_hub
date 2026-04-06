import { notFound } from "next/navigation";
import { allQuizData, testList } from "@/data";
import QuizEngine from "@/components/QuizEngine";
import AdSlot from "@/components/AdSlot";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return testList.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const quiz = allQuizData[slug];
  if (!quiz) return {};
  return {
    title: `${quiz.title} | PsychoHub`,
    description: quiz.description,
    openGraph: {
      title: quiz.title,
      description: quiz.description,
    },
  };
}

export default async function TestPage({ params }: Props) {
  const { slug } = await params;
  const quiz = allQuizData[slug];
  if (!quiz) notFound();

  return (
    <main className="min-h-screen">
      <div className="max-w-lg mx-auto px-4 pt-6 pb-2">
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">{quiz.emoji}</div>
          <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">{quiz.title}</h1>
          <p className="text-gray-500 text-sm mt-2">{quiz.description}</p>
          <div className="flex justify-center gap-3 mt-3 text-xs text-gray-400">
            <span>📋 {quiz.questions.length}문항</span>
            <span>⏱ {quiz.estimatedMinutes}분</span>
          </div>
        </div>

        {/* 테스트 소개 하단 광고 */}
        <AdSlot slot="1234567890" format="horizontal" className="mb-6" label="테스트 소개 하단 광고" />
      </div>

      <QuizEngine slug={slug} />
    </main>
  );
}
