import type { TestMeta, QuizData } from "@/types";
import loveTypeData from "./love-type";
import stressTypeData from "./stress-type";
import mbtiQuickData from "./mbti-quick";

export const allQuizData: Record<string, QuizData> = {
  "love-type": loveTypeData,
  "stress-type": stressTypeData,
  "mbti-quick": mbtiQuickData,
};

export const testList: TestMeta[] = [
  {
    slug: "love-type",
    title: "나의 연애 유형 테스트",
    description: "7개의 상황으로 알아보는 나의 연애 스타일",
    emoji: "💘",
    category: "연애",
    estimatedMinutes: 3,
    participantCount: 12847,
  },
  {
    slug: "stress-type",
    title: "나의 스트레스 해소 유형",
    description: "스트레스를 받을 때 나는 어떻게 풀까?",
    emoji: "💆",
    category: "심리",
    estimatedMinutes: 3,
    participantCount: 8392,
  },
  {
    slug: "mbti-quick",
    title: "MBTI 간이 테스트",
    description: "8문항으로 빠르게 알아보는 나의 MBTI",
    emoji: "🧩",
    category: "성격",
    estimatedMinutes: 2,
    participantCount: 21063,
  },
];
