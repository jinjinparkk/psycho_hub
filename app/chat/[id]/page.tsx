import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ChatRoom from "@/components/ChatRoom";
import type { ChatMessage } from "@/types";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data: room } = await supabase
    .from("chat_rooms")
    .select("name")
    .eq("id", id)
    .single();

  return {
    title: room ? `${room.name} | PsychoHub 채팅` : "채팅 | PsychoHub",
  };
}

export default async function ChatRoomPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: room } = await supabase
    .from("chat_rooms")
    .select("*")
    .eq("id", id)
    .single();

  if (!room) notFound();

  const { data: messages } = await supabase
    .from("chat_messages")
    .select("*")
    .eq("room_id", id)
    .order("created_at", { ascending: true })
    .limit(50);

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

  return (
    <ChatRoom
      roomId={id}
      roomName={room.name}
      initialMessages={(messages ?? []) as ChatMessage[]}
      currentUserId={currentUserId}
      currentUsername={currentUsername}
    />
  );
}
