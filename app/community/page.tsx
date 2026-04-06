import { createClient } from "@/lib/supabase/server";
import CommunityPost from "@/components/CommunityPost";
import AdSlot from "@/components/AdSlot";
import type { Post } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "커뮤니티 | PsychoHub",
  description: "다른 사람들의 심리테스트 결과를 보고 공감해보세요!",
};

export const dynamic = "force-dynamic";

export default async function CommunityPage() {
  const supabase = await createClient();

  const { data: userData } = await supabase.auth.getUser();
  const currentUserId = userData.user?.id;

  const { data: posts } = await supabase
    .from("posts")
    .select(`
      *,
      profiles(username, avatar_emoji),
      test_results(test_slug, result_type)
    `)
    .order("created_at", { ascending: false })
    .limit(30);

  // 현재 사용자의 좋아요 목록 조회
  let likedPostIds: Set<string> = new Set();
  if (currentUserId) {
    const { data: likes } = await supabase
      .from("likes")
      .select("post_id")
      .eq("user_id", currentUserId);
    likedPostIds = new Set(likes?.map((l) => l.post_id) ?? []);
  }

  const postsWithLikes = (posts ?? []).map((p) => ({
    ...p,
    user_liked: likedPostIds.has(p.id),
  })) as Post[];

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-extrabold text-gray-900 mb-2">커뮤니티 🌐</h1>
      <p className="text-gray-500 mb-6">모두의 테스트 결과를 구경해보세요!</p>

      {postsWithLikes.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🌱</p>
          <p className="font-medium">아직 공유된 결과가 없어요.</p>
          <p className="text-sm mt-1">테스트를 하고 첫 번째로 공유해보세요!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {postsWithLikes.map((post, idx) => (
            <>
              <CommunityPost key={post.id} post={post} currentUserId={currentUserId} />
              {/* 4번째 카드 뒤에 인피드 광고 */}
              {idx === 3 && (
                <AdSlot key="ad" slot="5566778899" format="auto" label="커뮤니티 인피드 광고" />
              )}
            </>
          ))}
        </div>
      )}
    </main>
  );
}
