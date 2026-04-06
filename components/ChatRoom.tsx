"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { ChatMessage } from "@/types";
import { timeAgo } from "@/lib/utils";
import { toast } from "sonner";

interface Props {
  roomId: string;
  roomName: string;
  initialMessages: ChatMessage[];
  currentUserId?: string;
  currentUsername?: string;
}

function getOrCreateNickname(): string {
  const saved = localStorage.getItem("chat_nickname");
  if (saved) return saved;
  const nickname = "익명_" + Math.random().toString(36).slice(2, 6).toUpperCase();
  localStorage.setItem("chat_nickname", nickname);
  return nickname;
}

export default function ChatRoom({
  roomId,
  roomName,
  initialMessages,
  currentUserId,
  currentUsername,
}: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  // 서버 렌더 시 window 미존재 → currentUsername 또는 "" / 클라이언트 hydrate 후 localStorage 반영
  const [nickname] = useState<string>(() => {
    if (typeof window === "undefined") return currentUsername ?? "";
    return currentUsername ?? getOrCreateNickname();
  });
  const bottomRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const channel = supabase
      .channel("room:" + roomId)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "chat_messages",
          filter: `room_id=eq.${roomId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as ChatMessage]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [roomId]); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || !nickname) return;
    setSubmitting(true);

    const { error } = await supabase.from("chat_messages").insert({
      room_id: roomId,
      user_id: currentUserId ?? null,
      nickname,
      content: text.trim(),
    });

    if (error) {
      toast.error("메시지 전송에 실패했어요.");
    } else {
      setText("");
    }
    setSubmitting(false);
  }

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      {/* 상단 헤더 */}
      <div className="bg-white border-b border-purple-100 px-4 py-3 flex items-center gap-3 shadow-sm">
        <Link href="/chat" className="text-gray-400 hover:text-purple-600 text-lg leading-none">
          ←
        </Link>
        <h1 className="font-bold text-gray-900 flex-1 truncate">{roomName}</h1>
        {/* suppressHydrationWarning: 익명닉네임은 서버/클라이언트 값이 다를 수 있음 */}
        <span className="text-xs text-gray-400 flex-shrink-0" suppressHydrationWarning>
          나: {nickname}
        </span>
      </div>

      {/* 메시지 목록 */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 bg-gray-50">
        {messages.length === 0 && (
          <p className="text-center text-gray-400 text-sm mt-8">
            첫 메시지를 보내보세요! 💬
          </p>
        )}
        {messages.map((msg) => {
          const isMe = msg.nickname === nickname;
          return (
            <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
              {isMe ? (
                <div className="flex flex-col items-end max-w-[70%]">
                  <div className="bg-purple-600 rounded-2xl rounded-tr-sm px-4 py-2.5">
                    <p className="text-sm text-white">{msg.content}</p>
                    <p className="text-[10px] text-purple-300 mt-1 text-right">
                      {timeAgo(msg.created_at)}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-start max-w-[70%]">
                  <span className="text-xs text-gray-500 mb-1 px-1">{msg.nickname}</span>
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-2.5 shadow-sm">
                    <p className="text-sm text-gray-800">{msg.content}</p>
                    <p className="text-[10px] text-gray-400 mt-1">{timeAgo(msg.created_at)}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* 입력창 */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-gray-100 px-4 py-3 bg-white flex gap-2"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="메시지를 입력하세요..."
          maxLength={500}
          disabled={submitting}
          className="flex-1 border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-purple-400 transition"
        />
        <button
          type="submit"
          disabled={!text.trim() || submitting}
          className="bg-purple-600 text-white px-5 py-3 rounded-2xl font-semibold text-sm hover:bg-purple-700 transition disabled:opacity-40"
        >
          전송
        </button>
      </form>
    </div>
  );
}
