"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import type { Profile } from "@/types";

const EMOJI_OPTIONS = [
  "🐱","🐶","🐰","🐻","🐼","🦊","🐯","🦁","🐸","🐧",
  "🦋","🌸","⭐","🌈","🍀","🎵","💜","🔥","🌙","😎",
];

interface Props {
  profile: Profile | null;
  userId: string;
}

export default function ProfileEditForm({ profile, userId }: Props) {
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState(profile?.username ?? "");
  const [emoji, setEmoji] = useState(profile?.avatar_emoji ?? "🐱");
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  async function handleSave() {
    if (!username.trim()) {
      toast.error("닉네임을 입력해주세요.");
      return;
    }
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({ username: username.trim(), avatar_emoji: emoji })
      .eq("id", userId);

    if (error) {
      toast.error("저장에 실패했어요. 다시 시도해주세요.");
    } else {
      toast.success("프로필이 저장됐어요!");
      setEditing(false);
    }
    setSaving(false);
  }

  if (!editing) {
    return (
      <button
        onClick={() => setEditing(true)}
        className="mt-3 text-sm text-purple-600 font-semibold hover:text-purple-800 transition"
      >
        ✏️ 프로필 수정
      </button>
    );
  }

  return (
    <div className="mt-4 w-full text-left">
      {/* 이모지 선택 */}
      <p className="text-xs text-gray-500 font-semibold mb-2">아바타 선택</p>
      <div className="grid grid-cols-10 gap-1 mb-4">
        {EMOJI_OPTIONS.map((e) => (
          <button
            key={e}
            onClick={() => setEmoji(e)}
            className={`text-2xl rounded-xl p-1 transition ${
              emoji === e ? "bg-purple-100 ring-2 ring-purple-400" : "hover:bg-gray-100"
            }`}
          >
            {e}
          </button>
        ))}
      </div>

      {/* 닉네임 입력 */}
      <p className="text-xs text-gray-500 font-semibold mb-2">닉네임</p>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        maxLength={20}
        placeholder="닉네임을 입력하세요"
        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-purple-400 transition mb-3"
      />

      {/* 버튼 */}
      <div className="flex gap-2">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex-1 bg-purple-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-purple-700 transition disabled:opacity-40"
        >
          {saving ? "저장 중..." : "저장"}
        </button>
        <button
          onClick={() => {
            setUsername(profile?.username ?? "");
            setEmoji(profile?.avatar_emoji ?? "🐱");
            setEditing(false);
          }}
          className="flex-1 border border-gray-200 text-gray-500 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-50 transition"
        >
          취소
        </button>
      </div>
    </div>
  );
}
