import Link from "next/link";
import { testList } from "@/data";
import TestCard from "@/components/TestCard";
import { createClient } from "@/lib/supabase/server";
import CommunityPost from "@/components/CommunityPost";
import type { Post } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PsychoHub — 나를 알아가는 심리테스트 커뮤니티",
  description: "연애 유형, MBTI, 스트레스 해소 유형 등 다양한 심리테스트를 즐기고 결과를 공유하세요!",
  openGraph: {
    title: "PsychoHub — 심리테스트 커뮤니티",
    description: "무료 심리테스트와 결과 공유 커뮤니티",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = await createClient();

  const { data: userData } = await supabase.auth.getUser();
  const currentUserId = userData.user?.id;

  const { data: latestPosts } = await supabase
    .from("posts")
    .select(`
      *,
      profiles(username, avatar_emoji),
      test_results(test_slug, result_type)
    `)
    .order("created_at", { ascending: false })
    .limit(4);

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      {/* 히어로 */}
      <section className="text-center py-12 mb-10">
        <div className="text-6xl mb-4">🧠</div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-3">
          나를 알아가는<br className="sm:hidden" /> 가장 재미있는 방법
        </h1>
        <p className="text-gray-500 text-base mb-6 max-w-sm mx-auto leading-relaxed">
          심리테스트로 나의 유형을 발견하고<br />
          커뮤니티에서 다른 사람들과 공유해보세요!
        </p>
        <Link
          href="/tests"
          className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
        >
          테스트 시작하기 →
        </Link>
      </section>

      {/* 인기 테스트 */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-gray-900">인기 테스트 🔥</h2>
          <Link href="/tests" className="text-sm text-purple-600 hover:text-purple-800 transition">
            전체 보기 →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testList.map((test) => (
            <TestCard key={test.slug} test={test} />
          ))}
        </div>
      </section>

      {/* 최신 커뮤니티 */}
      {latestPosts && latestPosts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-extrabold text-gray-900">커뮤니티 최신 글 🌐</h2>
            <Link href="/community" className="text-sm text-purple-600 hover:text-purple-800 transition">
              전체 보기 →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(latestPosts as Post[]).map((post) => (
              <CommunityPost key={post.id} post={post} currentUserId={currentUserId} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
