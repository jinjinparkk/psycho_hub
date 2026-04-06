import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
import { allQuizData } from "@/data";
import CommunityPost from "@/components/CommunityPost";
import CommentSection from "@/components/CommentSection";
import type { Post, Comment } from "@/types";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from("posts")
    .select("*, test_results(test_slug, result_type), profiles(username)")
    .eq("id", id)
    .single();

  if (!post) return {};
  const result = post.test_results
    ? allQuizData[post.test_results.test_slug]?.results[post.test_results.result_type]
    : null;

  return {
    title: result ? `${result.emoji} ${result.title} | PsychoHub 커뮤니티` : "커뮤니티 | PsychoHub",
    description: post.comment ?? `${post.profiles?.username ?? "익명"}님의 테스트 결과`,
  };
}

export default async function PostDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: userData } = await supabase.auth.getUser();
  const currentUserId = userData.user?.id;

  const { data: post } = await supabase
    .from("posts")
    .select(`
      *,
      profiles(username, avatar_emoji),
      test_results(test_slug, result_type)
    `)
    .eq("id", id)
    .single();

  if (!post) notFound();

  // 좋아요 여부 확인
  let userLiked = false;
  if (currentUserId) {
    const { data: like } = await supabase
      .from("likes")
      .select("post_id")
      .eq("post_id", id)
      .eq("user_id", currentUserId)
      .single();
    userLiked = !!like;
  }

  const { data: comments } = await supabase
    .from("comments")
    .select("*, profiles(username, avatar_emoji)")
    .eq("post_id", id)
    .order("created_at", { ascending: true });

  const postWithLike: Post = { ...post, user_liked: userLiked };

  return (
    <main className="max-w-lg mx-auto px-4 py-8">
      <CommunityPost post={postWithLike} currentUserId={currentUserId} />
      <CommentSection
        postId={id}
        initialComments={(comments ?? []) as Comment[]}
        currentUserId={currentUserId}
      />
    </main>
  );
}
