"use client";

import { useState } from "react";
import type { Comment } from "@/types";
import { timeAgo } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

interface Props {
  postId: string;
  initialComments: Comment[];
  currentUserId?: string;
}

export default function CommentSection({ postId, initialComments, currentUserId }: Props) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!currentUserId) {
      toast.error("댓글을 작성하려면 로그인이 필요해요!");
      return;
    }
    if (!text.trim()) return;
    setSubmitting(true);

    const { data } = await supabase
      .from("comments")
      .insert({ post_id: postId, user_id: currentUserId, content: text.trim() })
      .select("*, profiles(username, avatar_emoji)")
      .single();

    if (data) {
      setComments((prev) => [...prev, data as Comment]);
      setText("");
    }
    setSubmitting(false);
  }

  return (
    <div className="mt-6">
      <h3 className="font-bold text-gray-800 mb-4">댓글 {comments.length}개</h3>

      <div className="flex flex-col gap-3 mb-5">
        {comments.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">
            첫 번째 댓글을 남겨보세요! 😊
          </p>
        )}
        {comments.map((c) => (
          <div key={c.id} className="flex gap-3">
            <span className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-sm flex-shrink-0">
              {c.profiles?.avatar_emoji ?? "🐱"}
            </span>
            <div className="bg-gray-50 rounded-2xl px-4 py-3 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold text-gray-800">
                  {c.profiles?.username ?? "익명"}
                </span>
                <span className="text-xs text-gray-400">{timeAgo(c.created_at)}</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{c.content}</p>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={currentUserId ? "댓글을 입력하세요..." : "로그인 후 댓글을 남겨보세요"}
          disabled={!currentUserId || submitting}
          maxLength={300}
          className="flex-1 border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-purple-400 transition disabled:bg-gray-50"
        />
        <button
          type="submit"
          disabled={!currentUserId || !text.trim() || submitting}
          className="bg-purple-600 text-white px-4 py-3 rounded-2xl font-semibold text-sm hover:bg-purple-700 transition disabled:opacity-40"
        >
          등록
        </button>
      </form>
    </div>
  );
}
