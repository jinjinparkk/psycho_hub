import { testList } from "@/data";
import TestCard from "@/components/TestCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테스트 목록 | PsychoHub",
  description: "연애 유형, 스트레스 해소 방법, MBTI 간이 테스트 등 다양한 심리테스트를 무료로 즐겨보세요.",
};

export default function TestsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-extrabold text-gray-900 mb-2">심리 테스트 🧠</h1>
      <p className="text-gray-500 mb-6">나를 알아가는 가장 재미있는 방법</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {testList.map((test) => (
          <TestCard key={test.slug} test={test} />
        ))}
      </div>
    </main>
  );
}
