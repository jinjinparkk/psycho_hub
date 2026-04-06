import type { QuizData } from "@/types";

const stressTypeData: QuizData = {
  slug: "stress-type",
  title: "나의 스트레스 해소 유형",
  description: "스트레스를 받을 때 나는 어떤 유형일까? 🌊",
  emoji: "💆",
  category: "심리",
  estimatedMinutes: 3,
  scoreTypes: ["wave", "fire", "nature", "music"],
  calculateResult(scores) {
    return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  },
  questions: [
    {
      situation: "직장/학교에서 엄청 힘든 하루를 보냈다.",
      text: "집에 돌아오면 제일 먼저 하고 싶은 것은?",
      options: [
        { label: "샤워하고 침대에 쓰러져 유튜브/넷플릭스 정주행", scores: { wave: 2, fire: 0, nature: 1, music: 1 } },
        { label: "땀 흘릴 운동이나 러닝을 간다", scores: { wave: 0, fire: 2, nature: 1, music: 0 } },
        { label: "근처 공원이나 자연 속을 산책한다", scores: { wave: 1, fire: 0, nature: 2, music: 0 } },
        { label: "좋아하는 플레이리스트 틀고 멍때리기", scores: { wave: 1, fire: 0, nature: 0, music: 2 } },
      ],
    },
    {
      situation: "스트레스가 극에 달했을 때,",
      text: "가장 끌리는 행동은?",
      options: [
        { label: "맛있는 것을 실컷 먹으며 힐링한다", scores: { wave: 2, fire: 0, nature: 0, music: 1 } },
        { label: "격렬한 게임이나 격투기 영상을 본다", scores: { wave: 0, fire: 2, nature: 0, music: 0 } },
        { label: "멀리 드라이브하거나 낯선 곳을 걷는다", scores: { wave: 0, fire: 0, nature: 2, music: 1 } },
        { label: "큰 소리로 노래를 부르거나 악기를 연주한다", scores: { wave: 0, fire: 1, nature: 0, music: 2 } },
      ],
    },
    {
      situation: "친한 친구가 \"요즘 많이 힘들어 보여, 어떻게 풀어?\" 라고 물어봤다.",
      text: "나의 대답은?",
      options: [
        { label: "\"그냥 실컷 자고 쉬는 게 제일이야\"", scores: { wave: 2, fire: 0, nature: 1, music: 0 } },
        { label: "\"몸을 움직여야 머릿속이 비워져\"", scores: { wave: 0, fire: 2, nature: 1, music: 0 } },
        { label: "\"혼자 조용한 데서 멍하니 있어야 해\"", scores: { wave: 1, fire: 0, nature: 2, music: 1 } },
        { label: "\"음악 들으면 다 해결돼, 바로 회복해\"", scores: { wave: 0, fire: 0, nature: 0, music: 2 } },
      ],
    },
    {
      situation: "주말에 완전한 휴식 시간이 생겼다!",
      text: "가장 이상적인 스트레스 해소 방법은?",
      options: [
        { label: "아무 계획 없이 집에서 뒹굴뒹굴", scores: { wave: 2, fire: 0, nature: 0, music: 1 } },
        { label: "등산이나 사이클링으로 체력을 불태운다", scores: { wave: 0, fire: 2, nature: 1, music: 0 } },
        { label: "캠핑이나 바다, 숲 등 자연으로 떠난다", scores: { wave: 0, fire: 0, nature: 2, music: 1 } },
        { label: "콘서트, 공연, 또는 라이브 음악 카페 방문", scores: { wave: 1, fire: 0, nature: 0, music: 2 } },
      ],
    },
    {
      situation: "스트레스를 받을 때 식욕은 어떻게 변하나?",
      text: "솔직히 말하면?",
      options: [
        { label: "오히려 더 먹고 싶어진다 (먹으면 풀림)", scores: { wave: 2, fire: 1, nature: 0, music: 0 } },
        { label: "운동하고 나면 오히려 건강식이 당긴다", scores: { wave: 0, fire: 2, nature: 1, music: 0 } },
        { label: "자연 속에서 소박하게 먹으면 힐링됨", scores: { wave: 0, fire: 0, nature: 2, music: 1 } },
        { label: "음악이 있으면 뭘 먹어도 맛있음", scores: { wave: 1, fire: 0, nature: 0, music: 2 } },
      ],
    },
    {
      situation: "스트레스를 받으면 잠은 어떻게 자나?",
      text: "나의 수면 패턴은?",
      options: [
        { label: "더 많이 자고 싶어 – 수면이 최고의 치료제", scores: { wave: 2, fire: 0, nature: 1, music: 0 } },
        { label: "운동으로 지쳐야 잘 잠들 수 있어", scores: { wave: 0, fire: 2, nature: 0, music: 0 } },
        { label: "자연 소리(빗소리, 파도 소리)를 틀면 바로 잠든다", scores: { wave: 1, fire: 0, nature: 2, music: 1 } },
        { label: "자기 전에 음악을 꼭 들어야 편안해짐", scores: { wave: 0, fire: 0, nature: 0, music: 2 } },
      ],
    },
    {
      situation: "스트레스 상황이 끝났을 때,",
      text: "회복되었다는 신호는?",
      options: [
        { label: "다시 식욕이 돌아오고 기분이 가벼워진다", scores: { wave: 2, fire: 0, nature: 1, music: 1 } },
        { label: "몸이 가뿐하고 에너지가 넘친다", scores: { wave: 0, fire: 2, nature: 1, music: 0 } },
        { label: "마음이 평화롭고 여유롭게 느껴진다", scores: { wave: 1, fire: 0, nature: 2, music: 1 } },
        { label: "노래를 흥얼거리게 되거나 리듬을 탄다", scores: { wave: 0, fire: 0, nature: 0, music: 2 } },
      ],
    },
    {
      situation: "스트레스를 받는 상황에서 가장 힘든 것은?",
      text: "솔직하게 선택해보자.",
      options: [
        { label: "쉬지 못하고 계속 무언가를 해야 할 때", scores: { wave: 2, fire: 0, nature: 1, music: 0 } },
        { label: "에너지를 발산할 곳이 없을 때", scores: { wave: 0, fire: 2, nature: 0, music: 0 } },
        { label: "소음과 복잡한 공간에 갇혀 있을 때", scores: { wave: 1, fire: 0, nature: 2, music: 1 } },
        { label: "음악 없이 조용한 공간에 혼자 있을 때", scores: { wave: 0, fire: 0, nature: 0, music: 2 } },
      ],
    },
  ],
  results: {
    wave: {
      type: "wave",
      emoji: "🌊",
      title: "방류형",
      description:
        "스트레스를 받으면 충분한 휴식과 맛있는 음식으로 감정을 '방류'하는 타입이에요. 억지로 해결하려 하기보다는 자연스럽게 흘려보내는 방식을 선호해요. 수면과 음식이 최고의 회복제라는 걸 본능적으로 알고 있어요. 과도한 휴식이 무기력으로 이어지지 않도록 중간중간 작은 활동도 섞어보세요.",
      traits: ["충분한 수면 선호", "음식으로 위안", "자연스러운 감정 해소", "여유로운 회복 속도"],
      gradient: "gradient-wave",
    },
    fire: {
      type: "fire",
      emoji: "🔥",
      title: "소진형",
      description:
        "스트레스를 에너지로 전환해 신체 활동으로 태워버리는 타입이에요. 운동, 러닝, 격렬한 활동으로 머릿속을 비우는 것이 가장 효과적이에요. 몸을 극한까지 쓰고 나서야 비로소 마음이 편해지는 느낌을 잘 알아요. 과도한 운동으로 부상이 생기지 않도록 몸 상태도 체크하세요!",
      traits: ["운동으로 감정 해소", "에너지 전환형", "행동 지향적 회복", "빠른 기분 전환"],
      gradient: "gradient-fire",
    },
    nature: {
      type: "nature",
      emoji: "🌿",
      title: "회복형",
      description:
        "자연과 고요함 속에서 천천히 회복하는 타입이에요. 인위적인 소음과 복잡함에서 벗어나 자연의 리듬에 맞추면 스트레스가 자연스럽게 녹아내려요. 산책, 캠핑, 식물 가꾸기 같은 활동이 가장 효과적인 힐링이에요. 바쁜 일상에도 자연을 접할 시간을 꼭 확보해 두세요.",
      traits: ["자연 속 회복", "고요함 선호", "느린 치유 과정", "감각적 힐링"],
      gradient: "gradient-nature",
    },
    music: {
      type: "music",
      emoji: "🎵",
      title: "전환형",
      description:
        "음악으로 감정의 주파수를 바꾸는 타입이에요. 상황에 맞는 플레이리스트가 있으면 어떤 스트레스도 이겨낼 수 있다고 믿어요. 노래를 부르거나 악기를 연주하면서 감정을 표현하는 것도 좋아해요. 귀를 혹사하지 않도록 음량에 신경 써주는 것도 잊지 마세요!",
      traits: ["음악으로 감정 전환", "빠른 기분 전환", "청각적 힐링", "감정 표현형"],
      gradient: "gradient-music",
    },
  },
};

export default stressTypeData;
