export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { allQuizData } from "@/data";
import Link from "next/link";
import type { Metadata } from "next";
import ProfileEditForm from "@/components/ProfileEditForm";

export const metadata: Metadata = {
  title: "내 프로필 | PsychoHub",
};

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    redirect("/auth/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userData.user.id)
    .single();

  const { data: myResults } = await supabase
    .from("test_results")
    .select("*")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  return (
    <main className="max-w-lg mx-auto px-4 py-8">
      {/* 프로필 카드 */}
      <div className="bg-white rounded-3xl shadow-sm border border-purple-50 p-6 mb-6 text-center">
        <div className="text-5xl mb-3">{profile?.avatar_emoji ?? "🐱"}</div>
        <h1 className="text-xl font-extrabold text-gray-900">{profile?.username ?? "익명"}</h1>
        <p className="text-sm text-gray-400 mt-1">{userData.user.email}</p>
        <p className="text-xs text-gray-300 mt-1">
          가입일: {new Date(profile?.created_at ?? userData.user.created_at!).toLocaleDateString("ko-KR")}
        </p>
        <ProfileEditForm profile={profile} userId={userData.user.id} />
      </div>

      {/* 테스트 기록 */}
      <div>
        <h2 className="text-lg font-extrabold text-gray-900 mb-4">
          내 테스트 기록 ({myResults?.length ?? 0}개)
        </h2>

        {!myResults || myResults.length === 0 ? (
          <div className="text-center py-10 text-gray-400 bg-white rounded-2xl border border-gray-100">
            <p className="text-3xl mb-2">🧪</p>
            <p>아직 테스트 기록이 없어요!</p>
            <Link
              href="/tests"
              className="inline-block mt-4 text-sm text-purple-600 font-semibold hover:text-purple-800"
            >
              테스트 해보기 →
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {myResults.map((r) => {
              const quiz = allQuizData[r.test_slug];
              const result = quiz?.results[r.result_type];
              if (!quiz || !result) return null;
              return (
                <Link
                  key={r.id}
                  href={`/tests/${r.test_slug}/result/${r.result_type}`}
                  className={`${result.gradient} rounded-2xl p-4 text-white flex items-center gap-4 hover:opacity-90 transition`}
                >
                  <span className="text-3xl">{result.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs opacity-80 truncate">{quiz.title}</p>
                    <p className="font-bold">{result.title}</p>
                  </div>
                  <span className="text-xs opacity-70 flex-shrink-0">
                    {new Date(r.created_at).toLocaleDateString("ko-KR")}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
