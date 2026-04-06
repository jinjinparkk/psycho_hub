-- 채팅방
CREATE TABLE chat_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  created_by TEXT NOT NULL,
  message_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 채팅 메시지
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES chat_rooms(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  nickname TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS: 읽기/쓰기 모두 누구나 (anon 포함)
ALTER TABLE chat_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "rooms_select" ON chat_rooms FOR SELECT USING (true);
CREATE POLICY "rooms_insert" ON chat_rooms FOR INSERT WITH CHECK (true);
CREATE POLICY "messages_select" ON chat_messages FOR SELECT USING (true);
CREATE POLICY "messages_insert" ON chat_messages FOR INSERT WITH CHECK (true);

-- 메시지 카운트 트리거 함수
CREATE OR REPLACE FUNCTION update_message_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE chat_rooms SET message_count = message_count + 1 WHERE id = NEW.room_id;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_message_count
AFTER INSERT ON chat_messages
FOR EACH ROW EXECUTE FUNCTION update_message_count();
