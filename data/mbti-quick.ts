import type { QuizData } from "@/types";

// MBTI 간이 테스트: 8문항, 각 문항이 E/I, S/N, T/F, J/P 중 하나를 측정
// 최종 4글자 조합으로 결과 산출 (16종 → 대표 8종으로 단순화)

const mbtiQuickData: QuizData = {
  slug: "mbti-quick",
  title: "MBTI 간이 테스트",
  description: "8문항으로 알아보는 나의 MBTI 유형 🧠",
  emoji: "🧩",
  category: "성격",
  estimatedMinutes: 2,
  scoreTypes: ["E", "I", "S", "N", "T", "F", "J", "P"],
  calculateResult(scores) {
    const ei = (scores["E"] ?? 0) >= (scores["I"] ?? 0) ? "E" : "I";
    const sn = (scores["S"] ?? 0) >= (scores["N"] ?? 0) ? "S" : "N";
    const tf = (scores["T"] ?? 0) >= (scores["F"] ?? 0) ? "T" : "F";
    const jp = (scores["J"] ?? 0) >= (scores["P"] ?? 0) ? "J" : "P";
    const full = `${ei}${sn}${tf}${jp}`;
    // 16종을 8종으로 단순화 (NT/NF/ST/SF 계열)
    const mapping: Record<string, string> = {
      ENTJ: "ENTJ", ENTP: "ENTP",
      ENFJ: "ENFJ", ENFP: "ENFP",
      ESTJ: "ESTJ", ESTP: "ESTP",
      ESFJ: "ESFJ", ESFP: "ESFP",
      INTJ: "INTJ", INTP: "INTP",
      INFJ: "INFJ", INFP: "INFP",
      ISTJ: "ISTJ", ISTP: "ISTP",
      ISFJ: "ISFJ", ISFP: "ISFP",
    };
    return mapping[full] ?? full;
  },
  questions: [
    {
      text: "주말 계획을 세울 때 나는?",
      options: [
        { label: "친구들과 약속을 잡고 활동적으로 보낸다", scores: { E: 2 } },
        { label: "혼자 집에서 충전하는 시간을 갖는다", scores: { I: 2 } },
      ],
    },
    {
      text: "새로운 정보를 받아들일 때 나는?",
      options: [
        { label: "구체적인 사실과 세부 사항에 집중한다", scores: { S: 2 } },
        { label: "전체적인 패턴과 가능성을 먼저 본다", scores: { N: 2 } },
      ],
    },
    {
      text: "친구가 고민을 털어놓을 때 나는?",
      options: [
        { label: "논리적인 해결책을 먼저 제시한다", scores: { T: 2 } },
        { label: "공감하고 감정을 먼저 들어준다", scores: { F: 2 } },
      ],
    },
    {
      text: "여행을 갈 때 나는?",
      options: [
        { label: "일정과 숙소를 미리 꼼꼼히 계획한다", scores: { J: 2 } },
        { label: "즉흥적으로 그때그때 결정하며 다닌다", scores: { P: 2 } },
      ],
    },
    {
      situation: "처음 만난 사람들과 함께하는 자리,",
      text: "나는 어떤 편인가?",
      options: [
        { label: "먼저 말을 걸고 대화를 이끌어 간다", scores: { E: 2 } },
        { label: "조용히 관찰하다가 편해지면 말을 한다", scores: { I: 2 } },
      ],
    },
    {
      text: "무언가를 배울 때 나의 방식은?",
      options: [
        { label: "단계별로 차근차근, 실습 위주로 배운다", scores: { S: 2 } },
        { label: "원리와 맥락을 이해한 뒤 응용한다", scores: { N: 2 } },
      ],
    },
    {
      text: "중요한 결정을 내릴 때 주로 의존하는 것은?",
      options: [
        { label: "객관적인 데이터와 논리적 분석", scores: { T: 2 } },
        { label: "직관과 나의 가치관, 감정", scores: { F: 2 } },
      ],
    },
    {
      text: "마감이 다가올 때 나는?",
      options: [
        { label: "미리 끝내놔야 안심이 된다", scores: { J: 2 } },
        { label: "마감 직전 집중력이 오히려 최고조에 달한다", scores: { P: 2 } },
      ],
    },
  ],
  results: {
    // 대표 유형들만 정의 (calculateResult에서 반환한 값에 매핑됨)
    ENTJ: {
      type: "ENTJ", emoji: "👑", title: "ENTJ — 지휘관",
      description: "타고난 리더십과 전략적 사고를 가진 유형이에요. 목표를 향해 사람들을 이끄는 데 능하며, 효율과 성과를 중시합니다. 때로는 지나치게 직설적으로 느껴질 수 있으니 타인의 감정도 세심하게 챙겨보세요.",
      traits: ["전략적 리더십", "결단력", "효율 중시", "자신감"],
      gradient: "gradient-e",
    },
    ENTP: {
      type: "ENTP", emoji: "💡", title: "ENTP — 변론가",
      description: "창의적이고 지적 자극을 즐기는 유형이에요. 새로운 아이디어를 빠르게 연결하고 토론을 즐깁니다. 시작은 잘하지만 마무리가 약할 수 있으니 끝맺음에 신경써보세요.",
      traits: ["창의적 아이디어", "토론 선호", "빠른 적응", "지적 호기심"],
      gradient: "gradient-n",
    },
    ENFJ: {
      type: "ENFJ", emoji: "🌟", title: "ENFJ — 선도자",
      description: "사람들의 잠재력을 끌어내는 따뜻한 리더 유형이에요. 공감 능력이 뛰어나고 타인을 돕는 데서 보람을 느낍니다. 자신을 위한 시간도 충분히 가져보세요.",
      traits: ["높은 공감 능력", "카리스마", "타인 지원", "따뜻한 리더십"],
      gradient: "gradient-spring",
    },
    ENFP: {
      type: "ENFP", emoji: "🦋", title: "ENFP — 활동가",
      description: "열정적이고 창의적인 자유로운 영혼이에요. 새로운 가능성에 흥분하고 사람들에게 영감을 줍니다. 에너지가 넘치지만 집중력을 한 곳에 모으는 연습도 필요해요.",
      traits: ["열정과 창의성", "자유로운 영혼", "영감 전달", "사람 지향"],
      gradient: "gradient-flame",
    },
    ESTJ: {
      type: "ESTJ", emoji: "📋", title: "ESTJ — 경영자",
      description: "체계적이고 책임감이 강한 관리형이에요. 규칙과 질서를 중시하며 안정적인 환경을 만드는 데 탁월해요. 때로는 유연성도 발휘해 보세요.",
      traits: ["체계적 관리", "책임감", "결단력", "실용주의"],
      gradient: "gradient-j",
    },
    ESTP: {
      type: "ESTP", emoji: "⚡", title: "ESTP — 사업가",
      description: "에너지 넘치고 실용적인 행동파예요. 현재에 집중하고 빠른 판단력으로 문제를 해결합니다. 장기적인 계획도 함께 고려해보면 더 좋아요.",
      traits: ["행동파", "현실 감각", "적응력", "위기 대처"],
      gradient: "gradient-fire",
    },
    ESFJ: {
      type: "ESFJ", emoji: "🤝", title: "ESFJ — 집정관",
      description: "사람들을 돌보고 화합을 이끄는 따뜻한 유형이에요. 타인의 필요에 민감하고 공동체를 중요시합니다. 자신의 필요도 표현하는 연습을 해보세요.",
      traits: ["돌봄과 배려", "사교성", "화합 추구", "성실함"],
      gradient: "gradient-spring",
    },
    ESFP: {
      type: "ESFP", emoji: "🎉", title: "ESFP — 연예인",
      description: "활기차고 즉흥적인 엔터테이너 유형이에요. 지금 이 순간을 즐기고 주변에 활력을 불어넣어요. 계획을 세우는 습관도 길러보면 좋겠어요.",
      traits: ["활기찬 에너지", "즉흥성", "사교적", "현재 집중"],
      gradient: "gradient-music",
    },
    INTJ: {
      type: "INTJ", emoji: "🔭", title: "INTJ — 건축가",
      description: "독립적이고 전략적인 사고를 가진 완벽주의자예요. 장기적인 비전을 세우고 혼자서도 깊이 생각할 수 있어요. 가끔은 타인과 소통하며 관계도 가꿔보세요.",
      traits: ["전략적 사고", "독립성", "완벽주의", "장기 비전"],
      gradient: "gradient-i",
    },
    INTP: {
      type: "INTP", emoji: "🔬", title: "INTP — 논리학자",
      description: "이론적이고 지적 탐구를 즐기는 사고형이에요. 복잡한 문제를 분석하고 독창적인 해법을 찾는 데 탁월해요. 아이디어를 실행으로 옮기는 것도 도전해보세요.",
      traits: ["분석적 사고", "지적 탐구", "독창성", "논리 중시"],
      gradient: "gradient-t",
    },
    INFJ: {
      type: "INFJ", emoji: "🌌", title: "INFJ — 옹호자",
      description: "깊은 통찰과 강한 신념을 가진 드문 유형이에요. 타인을 이해하는 능력이 탁월하고 의미 있는 관계를 추구합니다. 자신만의 에너지도 잘 지켜야 해요.",
      traits: ["깊은 통찰", "강한 신념", "공감 능력", "이상주의"],
      gradient: "gradient-moon",
    },
    INFP: {
      type: "INFP", emoji: "🌸", title: "INFP — 중재자",
      description: "이상적이고 감성이 풍부한 낭만주의자예요. 진정성과 의미를 추구하며 창의적으로 자신을 표현합니다. 현실적인 목표도 함께 세워보면 좋아요.",
      traits: ["이상주의", "감성적", "창의적 표현", "진정성 추구"],
      gradient: "gradient-spring",
    },
    ISTJ: {
      type: "ISTJ", emoji: "🏛️", title: "ISTJ — 논리주의자",
      description: "신뢰할 수 있고 체계적인 완벽주의자예요. 맡은 일은 끝까지 해내고 전통과 안정을 중시합니다. 때로는 변화를 받아들이는 유연성도 발휘해보세요.",
      traits: ["신뢰성", "체계적", "책임감", "실용주의"],
      gradient: "gradient-j",
    },
    ISTP: {
      type: "ISTP", emoji: "🔧", title: "ISTP — 장인",
      description: "논리적이고 실용적인 분석가예요. 도구와 기계를 다루는 데 능하고 위기 상황에서 침착하게 대응합니다. 감정 표현도 조금씩 연습해보면 좋아요.",
      traits: ["논리적 분석", "실용적 기술", "침착함", "독립성"],
      gradient: "gradient-t",
    },
    ISFJ: {
      type: "ISFJ", emoji: "🛡️", title: "ISFJ — 수호자",
      description: "헌신적이고 따뜻한 보호자 유형이에요. 주변 사람들을 세심하게 챙기고 안정적인 환경을 만들어요. 자신의 필요도 당당하게 표현해보세요.",
      traits: ["헌신적", "세심함", "안정 추구", "실용적 배려"],
      gradient: "gradient-nature",
    },
    ISFP: {
      type: "ISFP", emoji: "🎨", title: "ISFP — 모험가",
      description: "감각적이고 유연한 예술가 기질의 유형이에요. 현재의 아름다움을 즐기고 진정성 있게 자신을 표현합니다. 장기 계획을 세워두면 더 안정적이에요.",
      traits: ["예술적 감각", "유연성", "진정성", "현재 중심"],
      gradient: "gradient-breeze",
    },
  },
};

export default mbtiQuickData;
