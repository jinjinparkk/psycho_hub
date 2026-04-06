import Link from "next/link";
import type { TestMeta } from "@/types";
import { formatCount } from "@/lib/utils";

interface Props {
  test: TestMeta;
}

export default function TestCard({ test }: Props) {
  return (
    <Link
      href={`/tests/${test.slug}`}
      className="group block bg-white rounded-2xl shadow-sm hover:shadow-md border border-purple-50 p-5 transition-all hover:-translate-y-1"
    >
      <div className="text-4xl mb-3">{test.emoji}</div>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
          {test.category}
        </span>
        <span className="text-xs text-gray-400">⏱ {test.estimatedMinutes}분</span>
      </div>
      <h3 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors leading-tight">
        {test.title}
      </h3>
      <p className="text-sm text-gray-500 mt-1 leading-relaxed">{test.description}</p>
      {test.participantCount && (
        <p className="text-xs text-gray-400 mt-3">
          👥 {formatCount(test.participantCount)}명 참여
        </p>
      )}
    </Link>
  );
}
