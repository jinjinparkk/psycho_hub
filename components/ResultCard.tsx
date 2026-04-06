"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { ResultType } from "@/types";
import ShareModal from "./ShareModal";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

interface Props {
  result: ResultType;
  quizSlug: string;
  quizTitle: string;
  scores: Record<string, number>;
}

export default function ResultCard({ result, quizSlug, quizTitle, scores }: Props) {
  const [showShare, setShowShare] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setIsLoggedIn(!!data.user));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function saveImage() {
    const { default: html2canvas } = await import("html2canvas");
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { scale: 2, useCORS: true });
    const link = document.createElement("a");
    link.download = `${quizSlug}_${result.type}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function shareUrl() {
    const url = `${location.origin}/tests/${quizSlug}/result/${result.type}`;
    if (navigator.share) {
      navigator.share({ title: `${quizTitle} — ${result.emoji} ${result.title}`, url });
    } else {
      navigator.clipboard.writeText(url);
      toast.success("링크가 복사되었습니다!");
    }
  }

  async function handleCommunityShare(comment: string) {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) return;

    const { data: resultRow, error: resultError } = await supabase
      .from("test_results")
      .insert({
        test_slug: quizSlug,
        user_id: userData.user.id,
        result_type: result.type,
        scores,
        is_public: true,
      })
      .select()
      .single();

    if (resultError || !resultRow) {
      toast.error("공유에 실패했어요. 다시 시도해주세요.");
      return;
    }

    const { error: postError } = await supabase.from("posts").insert({
      result_id: resultRow.id,
      user_id: userData.user.id,
      comment: comment || null,
    });

    if (postError) {
      toast.error("공유에 실패했어요. 다시 시도해주세요.");
    } else {
      toast.success("커뮤니티에 공유했어요! 🎉");
    }
  }

  return (
    <>
      {/* 이미지 저장용 카드 */}
      <div
        ref={cardRef}
        className={`${result.gradient} rounded-3xl p-8 text-white text-center shadow-xl`}
      >
        <p className="text-sm font-medium opacity-80 mb-1">{quizTitle}</p>
        <div className="text-7xl my-4">{result.emoji}</div>
        <h2 className="text-3xl font-extrabold mb-3">{result.title}</h2>
        <p className="text-base leading-relaxed opacity-90 mb-6">{result.description}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {result.traits.map((t) => (
            <span key={t} className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              #{t}
            </span>
          ))}
        </div>
        {result.compatibleWith && (
          <p className="mt-5 text-sm opacity-80">
            💕 잘 맞는 유형: <strong>{result.compatibleWith}</strong>
          </p>
        )}
        <p className="mt-6 text-xs opacity-60">psycho-hub.vercel.app</p>
      </div>

      {/* 액션 버튼 */}
      <div className="flex flex-col gap-3 mt-5">
        <button
          onClick={() => setShowShare(true)}
          className="w-full bg-purple-600 text-white py-4 rounded-2xl font-bold text-base hover:bg-purple-700 transition shadow-md"
        >
          🌐 커뮤니티에 공유하기
        </button>
        <div className="flex gap-3">
          <button
            onClick={shareUrl}
            className="flex-1 bg-white border-2 border-purple-200 text-purple-700 py-3 rounded-2xl font-semibold hover:bg-purple-50 transition text-sm"
          >
            🔗 링크 공유
          </button>
          <button
            onClick={saveImage}
            className="flex-1 bg-white border-2 border-gray-200 text-gray-700 py-3 rounded-2xl font-semibold hover:bg-gray-50 transition text-sm"
          >
            📸 이미지 저장
          </button>
        </div>
        <button
          onClick={() => router.push(`/tests/${quizSlug}`)}
          className="w-full text-center text-sm text-gray-400 hover:text-gray-600 py-2 transition"
        >
          다시 테스트하기 →
        </button>
      </div>

      {showShare && (
        <ShareModal
          onClose={() => setShowShare(false)}
          onShare={handleCommunityShare}
          isLoggedIn={isLoggedIn}
          resultEmoji={result.emoji}
          resultTitle={result.title}
        />
      )}
    </>
  );
}
