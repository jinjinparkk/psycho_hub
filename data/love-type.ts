import type { QuizData } from "@/types";

const loveTypeData: QuizData = {
  slug: "love-type",
  title: "나의 연애 유형 테스트",
  description: "7개의 상황으로 알아보는 나의 연애 스타일 🔥",
  emoji: "💘",
  category: "연애",
  estimatedMinutes: 3,
  scoreTypes: ["flame", "moon", "breeze", "spring"],
  calculateResult(scores) {
    return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  },
  questions: [
    {
      situation: "소개팅 당일, 상대가 갑자기 30분 늦는다고 연락이 왔다.",
      text: "나의 반응은?",
      options: [
        { label: "\"괜찮아, 빨리 와~\" 하고 설레며 기다린다", scores: { flame: 2, moon: 0, breeze: 1, spring: 1 } },
        { label: "카페에서 책 읽으며 여유롭게 기다린다", scores: { flame: 0, moon: 2, breeze: 1, spring: 1 } },
        { label: "\"나도 늦을 뻔했어~\" 하고 아무렇지 않게 대응한다", scores: { flame: 1, moon: 0, breeze: 2, spring: 1 } },
        { label: "먼저 맛있는 음료 시켜두고 인증샷 찍는다", scores: { flame: 0, moon: 1, breeze: 0, spring: 2 } },
      ],
    },
    {
      situation: "사귄 지 3개월, 연인이 \"요즘 좀 바빠\"라고 연락이 뜸해졌다.",
      text: "나의 반응은?",
      options: [
        { label: "직접 \"보고 싶어, 언제 만나?\" 하고 솔직하게 표현한다", scores: { flame: 2, moon: 0, breeze: 0, spring: 1 } },
        { label: "이해하면서 기다리되 혼자 속으로 그리워한다", scores: { flame: 0, moon: 2, breeze: 0, spring: 1 } },
        { label: "나도 내 할 일 하면서 자연스럽게 기다린다", scores: { flame: 0, moon: 0, breeze: 2, spring: 1 } },
        { label: "맛있는 걸 사들고 깜짝 방문을 계획한다", scores: { flame: 1, moon: 0, breeze: 0, spring: 2 } },
      ],
    },
    {
      situation: "연인과 처음으로 여행을 가게 됐다!",
      text: "나는 어떻게 준비하나?",
      options: [
        { label: "가보고 싶었던 곳 빽빽이 리스트업하고 루트 짜기", scores: { flame: 2, moon: 0, breeze: 0, spring: 1 } },
        { label: "숙소 분위기 꼼꼼히 조사, 야경 좋은 곳 예약", scores: { flame: 0, moon: 2, breeze: 0, spring: 1 } },
        { label: "\"어디든 좋아~ 같이면 돼\" 하고 상대에게 맡긴다", scores: { flame: 0, moon: 0, breeze: 2, spring: 1 } },
        { label: "커플 인생샷 스팟과 맛집 먼저 리서치", scores: { flame: 1, moon: 0, breeze: 0, spring: 2 } },
      ],
    },
    {
      situation: "연인과 작은 다툼이 있었다. 지금 감정이 좀 격해진 상태.",
      text: "나는 어떻게 하나?",
      options: [
        { label: "바로 \"지금 전화하자\" 하고 당장 해결하려 한다", scores: { flame: 2, moon: 0, breeze: 0, spring: 0 } },
        { label: "잠시 혼자 감정 정리하고 나서 차분히 이야기한다", scores: { flame: 0, moon: 2, breeze: 1, spring: 0 } },
        { label: "\"쿨하게 넘어가자\" 하고 먼저 화해 메시지 보낸다", scores: { flame: 0, moon: 0, breeze: 2, spring: 1 } },
        { label: "맛있는 걸 사러 가면서 기분 전환 후 화해한다", scores: { flame: 0, moon: 0, breeze: 0, spring: 2 } },
      ],
    },
    {
      situation: "연인이 생일 선물로 뭘 원하는지 물어봤다.",
      text: "나의 대답은?",
      options: [
        { label: "\"네가 직접 골라줘, 그게 더 좋아\"", scores: { flame: 2, moon: 1, breeze: 0, spring: 0 } },
        { label: "좋아하는 것들 자세히 설명해서 힌트 준다", scores: { flame: 0, moon: 2, breeze: 0, spring: 1 } },
        { label: "\"뭐든 괜찮아, 부담 갖지 마\"", scores: { flame: 0, moon: 0, breeze: 2, spring: 0 } },
        { label: "위시리스트 캡처해서 링크 공유한다", scores: { flame: 0, moon: 0, breeze: 0, spring: 2 } },
      ],
    },
    {
      situation: "연인이 \"너는 나한테 어떤 사람이야?\" 라고 물어봤다.",
      text: "나의 대답은?",
      options: [
        { label: "\"네 인생에서 가장 중요한 사람이 되고 싶어\"", scores: { flame: 2, moon: 0, breeze: 0, spring: 1 } },
        { label: "\"항상 네 곁에서 조용히 응원하는 사람\"", scores: { flame: 0, moon: 2, breeze: 1, spring: 0 } },
        { label: "\"편하게 웃을 수 있는 친구 같은 사람\"", scores: { flame: 0, moon: 0, breeze: 2, spring: 1 } },
        { label: "\"너랑 행복한 추억 계속 만들고 싶은 사람\"", scores: { flame: 0, moon: 1, breeze: 0, spring: 2 } },
      ],
    },
    {
      situation: "오랫동안 짝사랑하던 상대가 갑자기 연락이 왔다!",
      text: "나의 첫 반응은?",
      options: [
        { label: "심장이 터질 것 같지만 바로 답장하고 만날 약속 잡는다", scores: { flame: 2, moon: 0, breeze: 0, spring: 1 } },
        { label: "설레면서도 신중하게 답장 내용을 고민한다", scores: { flame: 0, moon: 2, breeze: 0, spring: 1 } },
        { label: "자연스럽게 대화하면서 상황 파악부터 한다", scores: { flame: 0, moon: 0, breeze: 2, spring: 0 } },
        { label: "친구한테 먼저 스크린샷 보내고 같이 답장 작성", scores: { flame: 1, moon: 0, breeze: 0, spring: 2 } },
      ],
    },
  ],
  results: {
    flame: {
      type: "flame",
      emoji: "🔥",
      title: "불꽃형",
      description:
        "당신의 연애는 뜨겁고 열정적입니다. 좋아하면 바로 표현하고, 상대에게 온전히 집중하는 스타일이에요. 연애할 때 완전히 불태우는 타입이라 상대는 사랑받는 느낌을 충분히 받을 수 있어요. 다만 강도가 높아서 지치지 않도록 자신의 에너지도 챙겨주세요!",
      traits: ["직접적인 감정 표현", "열정적 몰입", "빠른 결단력", "솔직한 소통"],
      gradient: "gradient-flame",
      compatibleWith: "달빛형",
    },
    moon: {
      type: "moon",
      emoji: "🌙",
      title: "달빛형",
      description:
        "조용하지만 깊고 진한 사랑을 하는 타입이에요. 감정을 속으로 오래 품다가 표현하는 편이라 상대는 처음엔 모를 수 있지만, 시간이 지날수록 진심이 전달돼요. 섬세하고 배려가 깊어서 함께할수록 더 좋아지는 유형입니다.",
      traits: ["깊은 내면의 감정", "섬세한 배려", "신중한 표현", "신뢰 기반 관계"],
      gradient: "gradient-moon",
      compatibleWith: "불꽃형",
    },
    breeze: {
      type: "breeze",
      emoji: "🦋",
      title: "바람형",
      description:
        "자유롭고 쿨한 연애를 선호하는 타입이에요. 집착하지 않고 서로의 공간을 존중하면서 자연스럽게 흘러가는 관계를 좋아해요. 함께 있으면 편안하고 부담이 없어서 친구 같은 연인 스타일이라는 말을 자주 듣는 편이에요.",
      traits: ["독립적인 관계", "자유로운 소통", "쿨한 감정 처리", "편안한 동반자"],
      gradient: "gradient-breeze",
      compatibleWith: "봄비형",
    },
    spring: {
      type: "spring",
      emoji: "🌸",
      title: "봄비형",
      description:
        "설레고 달달한 순간들을 소중히 여기는 낭만주의자예요. 함께하는 시간마다 특별한 추억을 만들려 노력하고, 작은 것에도 의미를 부여하는 감성적인 타입이에요. 연인에게 행복한 기억을 선물하는 것을 가장 큰 기쁨으로 삼아요.",
      traits: ["낭만적인 이벤트", "감성적 추억 만들기", "세심한 챙김", "긍정적 에너지"],
      gradient: "gradient-spring",
      compatibleWith: "바람형",
    },
  },
};

export default loveTypeData;
