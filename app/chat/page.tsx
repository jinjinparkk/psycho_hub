import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import CreateRoomForm from "./CreateRoomForm";
import type { ChatRoom } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "채팅 | PsychoHub",
  description: "실시간으로 다른 사람들과 채팅해보세요!",
};

export const dynamic = "force-dynamic";

export default async function ChatPage() {
  const supabase = await createClient();

  const { data: userData } = await supabase.auth.getUser();
  const currentUserId = userData.user?.id;

  let currentUsername: string | undefined;
  if (currentUserId) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("username")
      .eq("id", currentUserId)
      .single();
    currentUsername = profile?.username ?? undefined;
  }

  const { data: rooms } = await supabase
    .from("chat_rooms")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">채팅 💬</h1>
          <p className="text-gray-500 text-sm mt-1">누구나 참여할 수 있어요!</p>
        </div>
        <CreateRoomForm currentUsername={currentUsername} />
      </div>

      {!rooms || rooms.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🌱</p>
          <p className="font-medium">아직 채팅방이 없어요.</p>
          <p className="text-sm mt-1">첫 번째 채팅방을 만들어보세요!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {(rooms as ChatRoom[]).map((room) => (
            <Link
              key={room.id}
              href={`/chat/${room.id}`}
              className="bg-white rounded-2xl border border-gray-100 p-4 hover:border-purple-200 hover:shadow-sm transition flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-lg flex-shrink-0">
                💬
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">{room.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {room.created_by} 개설 ·{" "}
                  {new Date(room.created_at).toLocaleDateString("ko-KR")}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-semibold text-purple-600">{room.message_count}</p>
                <p className="text-xs text-gray-400">메시지</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
