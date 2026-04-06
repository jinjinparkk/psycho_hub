"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface Props {
  onClose: () => void;
  onShare: (comment: string) => Promise<void>;
  isLoggedIn: boolean;
  resultEmoji: string;
  resultTitle: string;
}

export default function ShareModal({ onClose, onShare, isLoggedIn, resultEmoji, resultTitle }: Props) {
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const supabase = createClient();

  async function handleGoogleLogin() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback` },
    });
  }

  async function handleSubmit() {
    if (!isLoggedIn) return;
    setLoading(true);
    await onShare(comment);
    setLoading(false);
    setDone(true);
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl">
        <div className="text-center mb-5">
          <div className="text-4xl mb-2">{resultEmoji}</div>
          <h3 className="font-bold text-gray-900 text-lg">{resultTitle}</h3>
          <p className="text-sm text-gray-500 mt-1">커뮤니티에 결과를 공유해보세요!</p>
        </div>

        {done ? (
          <div className="text-center py-4">
            <div className="text-4xl mb-3">🎉</div>
            <p className="font-semibold text-gray-800">공유 완료!</p>
            <p className="text-sm text-gray-500 mt-1">커뮤니티에서 확인해보세요.</p>
            <button
              onClick={onClose}
              className="mt-4 w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
            >
              닫기
            </button>
          </div>
        ) : !isLoggedIn ? (
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">
              커뮤니티에 공유하려면 로그인이 필요해요
            </p>
            <button
              onClick={handleGoogleLogin}
              className="w-full bg-white border-2 border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 48 48">
                <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.2 6.2 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 20-9 20-20 0-1.3-.1-2.6-.4-3.9z"/>
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.2 6.2 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
                <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.3 35.5 26.8 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
                <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.4 4.3-4.4 5.6l6.2 5.2C36.9 36.2 44 31 44 24c0-1.3-.1-2.6-.4-3.9z"/>
              </svg>
              Google로 로그인
            </button>
            <button onClick={onClose} className="mt-3 w-full text-sm text-gray-400 hover:text-gray-600">
              취소
            </button>
          </div>
        ) : (
          <>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="한 마디 남겨보세요 (선택)"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none outline-none focus:border-purple-400 transition"
              rows={3}
              maxLength={200}
            />
            <div className="flex gap-2 mt-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition"
              >
                취소
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition disabled:opacity-50"
              >
                {loading ? "공유 중..." : "공유하기"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
