"use client";

import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/types";
import { timeAgo } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { allQuizData } from "@/data";
import { toast } from "sonner";

interface Props {
  post: Post;
  currentUserId?: string;
}

export default function CommunityPost({ post, currentUserId }: Props) {
  const [liked, setLiked] = useState(post.user_liked ?? false);
  const [likeCount, setLikeCount] = useState(post.like_count ?? 0);
  const [deleted, setDeleted] = useState(false);
  const supabase = createClient();

  async function handleDelete() {
    if (!confirm("포스트를 삭제할까요?")) return;
    const { error } = await supabase.from("posts").delete().eq("id", post.id);
    if (error) {
      toast.error("삭제에 실패했어요. 다시 시도해주세요.");
    } else {
      setDeleted(true);
      toast.success("포스트가 삭제됐어요.");
    }
  }

  const result = post.test_results
    ? allQuizData[post.test_results.test_slug]?.results[post.test_results.result_type]
    : null;

  async function toggleLike() {
    if (!currentUserId) {
      toast.error("좋아요를 누르려면 로그인이 필요해요!");
      return;
    }
    const prevLiked = liked;
    const prevCount = likeCount;
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));

    const { error } = liked
      ? await supabase.from("likes").delete().match({ post_id: post.id, user_id: currentUserId })
      : await supabase.from("likes").insert({ post_id: post.id, user_id: currentUserId });

    if (error) {
      setLiked(prevLiked);
      setLikeCount(prevCount);
      toast.error("잠시 후 다시 시도해주세요.");
    }
  }

  if (!result || !post.test_results || deleted) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
      {/* 결과 배너 */}
      <Link href={`/community/${post.id}`}>
        <div className={`${result.gradient} px-5 py-4 text-white`}>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{result.emoji}</span>
            <div>
              <p className="text-xs opacity-80">
                {allQuizData[post.test_results.test_slug]?.title}
              </p>
              <p className="font-bold text-lg leading-tight">{result.title}</p>
            </div>
          </div>
          {post.comment && (
            <p className="mt-2 text-sm opacity-90 line-clamp-2">&ldquo;{post.comment}&rdquo;</p>
          )}
        </div>
      </Link>

      {/* 메타 */}
      <div className="px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center text-sm">
            {post.profiles?.avatar_emoji ?? "🐱"}
          </span>
          <span className="text-sm text-gray-600">
            {post.profiles?.username ?? "익명"}
          </span>
          <span className="text-xs text-gray-400">{timeAgo(post.created_at)}</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLike}
            className={`flex items-center gap-1 text-sm transition ${
              liked ? "text-red-500" : "text-gray-400 hover:text-red-400"
            }`}
          >
            {liked ? "❤️" : "🤍"} {likeCount}
          </button>
          <Link href={`/community/${post.id}`} className="flex items-center gap-1 text-sm text-gray-400 hover:text-purple-500 transition">
            💬 {post.comment_count}
          </Link>
          {currentUserId === post.user_id && (
            <button
              onClick={handleDelete}
              className="text-xs text-gray-300 hover:text-red-400 transition"
            >
              삭제
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
