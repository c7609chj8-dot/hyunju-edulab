export const portfolioCases = [
  {
    kind: "production" as const,
    slug: "website",
    category: "홈페이지 구축",
    title: "현주에듀랩 홈페이지",
    audience: "학교·교육기관·기업의 교육 담당자",
    summary: "교육 분야와 강사 소개, 교육자료를 살펴보고 이메일·전화로 교육을 문의할 수 있는 홈페이지입니다.",
    goal: "방문자가 교육 분야와 제공 범위를 파악하고 필요한 자료와 문의 화면을 쉽게 찾게 합니다.",
    activities: [
      "공통 메뉴와 모바일 탐색을 구성하고 현재 위치를 표시했습니다.",
      "교육 분야 4종과 강사 소개, 자료 검색·상세 화면을 연결했습니다.",
      "문의 화면에서 대표 이메일과 전화 상담을 바로 이용하도록 연결했습니다.",
    ],
    result: "교육 프로그램 4종과 강사 소개, 자료 검색·상세페이지, 이메일·전화 문의 동선을 제공합니다.",
    status: "홈페이지 운영",
    limitation: "문의는 이메일 또는 전화로 받습니다. 홈페이지 내 온라인 문의 접수·저장·자동 알림은 제공하지 않습니다.",
    links: [
      { href: "/education", label: "교육 프로그램 보기" },
      { href: "/materials", label: "교육자료실 보기" },
    ],
  },
  {
    slug: "teaching-materials",
    kind: "production" as const,
    category: "교육자료 준비",
    title: "초등 환경·교통안전 자료",
    audience: "초등학생 수업을 준비하는 교사·교육 담당자",
    summary: "자원순환과 교통안전 수업의 학습 목표와 활동 예시를 정리했습니다.",
    goal: "수업을 준비하는 교사가 주제별 학습 목표와 참여 활동을 빠르게 파악하게 합니다.",
    activities: [
      "탄소중립·자원순환 자료에 적게 쓰기, 다시 쓰기, 바르게 버리기 학습 목표를 정리했습니다.",
      "교통안전 자료에 차량 사각지대 찾기와 안전한 횡단 역할극 활동 예시를 정리했습니다.",
      "자료명과 주제 키워드로 소개 내용을 찾을 수 있도록 검색 화면을 구성했습니다.",
    ],
    result: "자료 2종의 소개, 학습 목표와 활동 예시를 교육자료실에서 확인할 수 있습니다.",
    status: "학습 목표·활동 예시 공개",
    limitation: "학습 목표와 활동 예시를 공개합니다. 자원순환 자료에는 홈페이지용으로 새로 작성한 학습용 텍스트 샘플을 추가했으며 실제 출강 교안은 제공하지 않습니다. 실제 수업 실시 결과나 학습 효과를 검증한 사례는 아닙니다.",
    links: [
      { href: "/materials/carbon-neutrality", label: "탄소중립·자원순환 자료 소개" },
      { href: "/materials/traffic-safety", label: "교통안전 자료 소개" },
    ],
  },
];

// 공개 출강 이력: 사용자가 제공한 기관명과 교육 범위. 날짜·성과는 추가하지 않는다.
export const teachingHistory = [
  {
    "id": "kindergarten",
    "group": "early",
    "field": "유치원",
    "institutions": "부산 새결유치원 · 울산 상안유치원 등",
    "topic": "화재·지진 대피훈련 및 유아 응급처치·심폐소생술 교육"
  },
  {
    "id": "elementary",
    "group": "early",
    "field": "초등학교",
    "institutions": "부산 공덕초등학교 · 문경 점촌북초등학교 등",
    "topic": "재난·생활·교통안전교육 및 참여형 안전 퀴즈·역할극"
  },
  {
    "id": "middle",
    "group": "school",
    "field": "중학교",
    "institutions": "부산 성산중학교 · 부산 정관중학교 등",
    "topic": "청소년 생활·교통안전 및 학교폭력 예방 교육"
  },
  {
    "id": "high",
    "group": "school",
    "field": "고등학교",
    "institutions": "부산기계공업고등학교 · 부산 금명여자고등학교 등",
    "topic": "예비 기술인·고등학생 산업안전 및 현장 사고 예방 교육"
  },
  {
    "id": "gifted",
    "group": "school",
    "field": "영재학교",
    "institutions": "한국과학영재학교",
    "topic": "실험·학교 생활 연계 재난·안전 예방 맞춤 교육"
  },
  {
    "id": "special",
    "group": "school",
    "field": "특수학교",
    "institutions": "부산배화학교 · 부산솔빛학교",
    "topic": "학생 눈높이 맞춤형 재난·생활 안전교육"
  },
  {
    "id": "workplace",
    "group": "business",
    "field": "기업·현장",
    "institutions": "산청 영록건설 · 롯데건설 등",
    "topic": "건설·제조 현장 근로자 산업안전보건 및 위험성평가 교육"
  },
  {
    "id": "business-ai",
    "group": "business",
    "field": "기업 AI 교육",
    "institutions": "부산 메리츠화재 등",
    "topic": "임직원·실무자 대상 업무 적용형 AI 활용교육"
  }
] as const;

function historyFor(id: (typeof teachingHistory)[number]["id"]) {
  const history = teachingHistory.find((entry) => entry.id === id);
  if (!history) throw new Error(`Unknown teaching history: ${id}`);
  return history;
}

// 기관명·대상·교육 주제는 공개 출강 이력이다. 아래 구성 예시는 과거 차시의 기록이 아니다.
export const teachingCases = [
  {
    kind: "teaching" as const,
    slug: "school-safety",
    category: "학교안전 출강",
    title: "초등 재난·생활·교통안전 교육",
    history: historyFor("elementary"),
    audience: "초등학생",
    program: "school-safety",
    summary: "부산 공덕초등학교·문경 점촌북초등학교 등 초등학교 출강 이력과 참여형 안전교육 주제를 소개합니다.",
    focus: "학생이 일상에서 만나는 안전 상황을 이해하고, 퀴즈와 역할극으로 안전 행동을 생각해보는 교육입니다.",
    example: ["학년과 학교생활에 맞는 재난·생활·교통 상황 살펴보기", "안전 퀴즈와 역할극으로 상황별 행동 생각하기", "학교와 일상에서 실천할 안전 약속 정리하기"],
  },
  {
    kind: "teaching" as const,
    slug: "industrial-safety",
    category: "산업안전 출강",
    title: "현장 근로자 산업안전·위험성평가 교육",
    history: historyFor("workplace"),
    audience: "건설·제조 현장 근로자",
    program: "industrial-safety",
    summary: "산청 영록건설·롯데건설 등 기업·현장 출강 이력과 산업안전보건·위험성평가 교육 주제를 소개합니다.",
    focus: "작업 환경의 위험요인과 예방 행동을 함께 살펴보는 교육입니다. 현장별 작업 유형과 참여자의 경험에 맞춰 주제를 협의합니다.",
    example: ["작업 상황과 위험요인 살펴보기", "위험 찾기와 예방 조치의 우선순위 토의하기", "현장에 적용할 안전 행동 정리하기"],
  },
  {
    kind: "teaching" as const,
    slug: "corporate-ai",
    category: "기업 AI 출강",
    title: "기업 실무자를 위한 업무 적용형 AI 교육",
    history: historyFor("business-ai"),
    audience: "기업 임직원·실무자",
    program: "ai",
    summary: "부산 메리츠화재 등 기업 출강 이력과 임직원·실무자 대상 업무 적용형 AI 활용교육 주제를 소개합니다.",
    focus: "업무에서 AI를 활용할 목적을 정하고 결과를 검토하는 교육입니다. 구체적인 업무와 사용 도구는 상담에서 확인합니다.",
    example: ["AI 활용 목적과 입력 정보의 공개 가능 범위 점검하기", "개인정보·회사 기밀을 제외한 예시로 업무 문서 초안 만들기", "결과의 정확성을 검토하고 수정·적용 방법 정리하기"],
  },
] as const;

export type TeachingCase = (typeof teachingCases)[number];
export const allPortfolioCases = [...teachingCases, ...portfolioCases];
