"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function getOrCreateNickname(): string {
  const saved = localStorage.getItem("chat_nickname");
  if (saved) return saved;
  const nickname = "익명_" + Math.random().toString(36).slice(2, 6).toUpperCase();
  localStorage.setItem("chat_nickname", nickname);
  return nickname;
}

export default function CreateRoomForm({ currentUsername }: { currentUsername?: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  // 서버/클라이언트 닉네임 초기화 (lazy initializer)
  const [nickname] = useState<string>(() => {
    if (typeof window === "undefined") return currentUsername ?? "";
    return currentUsername ?? getOrCreateNickname();
  });
  const router = useRouter();
  const supabase = createClient();

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !nickname) return;
    setLoading(true);

    const { data, error } = await supabase
      .from("chat_rooms")
      .insert({ name: name.trim(), created_by: nickname })
      .select("id")
      .single();

    setLoading(false);
    if (!error && data) {
      router.push(`/chat/${data.id}`);
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-purple-700 transition"
      >
        + 채팅방 만들기
      </button>
    );
  }

  return (
    <form onSubmit={handleCreate} className="flex gap-2 items-center flex-wrap">
      <input
        autoFocus
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="방 이름을 입력하세요"
        maxLength={40}
        className="border border-purple-300 rounded-2xl px-4 py-2 text-sm outline-none focus:border-purple-500 transition w-52"
      />
      <button
        type="submit"
        disabled={!name.trim() || loading}
        className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-purple-700 transition disabled:opacity-40"
      >
        {loading ? "생성 중..." : "만들기"}
      </button>
      <button
        type="button"
        onClick={() => { setOpen(false); setName(""); }}
        className="text-gray-400 hover:text-gray-600 text-sm px-2"
      >
        취소
      </button>
    </form>
  );
}
