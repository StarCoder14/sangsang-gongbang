// 작품 목록임. 새 작품이 생기면 여기에 한 줄 추가하면 카드가 알아서 생김
const projects = [
  { category: "AI", title: "자율주행 RC카", description: "미리 지도를 받지 않고, 달리면서 거리 센서로 지도를 그려 목적지까지 찾아가는 RC카. 시뮬레이터와 실제 차가 같은 코드를 씀. (팀 프로젝트)" },
  { category: "AI", title: "진화 시뮬레이터", description: "자연선택, 유전적 부동, 공진화, 종분화를 한 세계에서 이어진 사건으로 관찰하는 시뮬레이터. 후성유전이 있을 때와 없을 때를 비교함." },
  { category: "AI", title: "진화 시장", description: "" },
  { category: "AI", title: "AI 학습률 실험", description: "" },
  { category: "Data", title: "세계 기후 그래프 갤러리", description: "통합사회 수업에 쓰려고 만든 세계 기후 그래프 모음." },
  { category: "Data", title: "접선 거리 시각화", description: "수학 개념을 그림으로 보여 주는 시각화." },
  { category: "Data", title: "최단거리 넓이 시각화", description: "수학 개념을 그림으로 보여 주는 시각화." },
  { category: "Game", title: "다빈치코드 온라인", description: "2~4명이 브라우저에서 방을 만들어 하는 다빈치코드. 특수카드가 들어간 확장판과 AI 상대도 있음." },
  { category: "Game", title: "ALGORITHM DEFENSE", description: "" },
  { category: "Game", title: "포커 스퀘어: 족보 크래프트", description: "" },
  { category: "Game", title: "궁극의 틱택토 멀티", description: "" },
  { category: "Game", title: "추리게임", description: "" },
  { category: "Game", title: "따라하기: 기억력 게임", description: "" },
  { category: "Game", title: "세포키우기", description: "" },
  { category: "Game", title: "Ability Chess", description: "" },
  { category: "Security", title: "비밀번호 측정기 연구", description: "회원가입 때 나오는 '강함' 표시가 진짜 안전한 비밀번호를 골라내는지, 측정기 두 개를 만들어 비교한 연구." },
  { category: "Web", title: "수행평가 알림 달력", description: "수행평가 일정을 달력으로 모아 보는 페이지." },
  { category: "Web", title: "과목 선택 도우미", description: "고등학교 과목 선택을 도와주는 페이지." },
  { category: "Web", title: "디지털 라디오", description: "DJ 화면에서 방송하면 듣는 사람 화면에서 받는 웹 라디오." },
  { category: "Web", title: "타임캡슐 라디오", description: "" },
  { category: "Web", title: "자리바꾸기", description: "반 자리를 정하는 자리바꾸기 프로그램." },
  { category: "Web", title: "TTS 발표 도구", description: "글을 읽어 주는 목소리로 발표를 돕는 도구." },
  { category: "Web", title: "국어 맞춤법·한자성어 퀴즈", description: "" },
  { category: "Web", title: "파이썬 시험 대비 퀴즈", description: "" },
  { category: "Web", title: "한국사 마스터", description: "한국사 연도와 사건을 외우는 학습 사이트." },
  { category: "Web", title: "스포츠 클럽 페이지", description: "" },
  { category: "Web", title: "홍보물 라운지", description: "" },
];

const ALL = "전체";
const categories = [ALL, ...new Set(projects.map((project) => project.category))];
let selectedCategory = ALL;

const filterArea = document.getElementById("filters");
const cardArea = document.getElementById("cards");

function drawCards() {
  cardArea.innerHTML = "";
  for (const project of projects) {
    if (selectedCategory !== ALL && project.category !== selectedCategory) continue;

    const card = document.createElement("article");
    card.className = "card";

    const category = document.createElement("div");
    category.className = "card-category";
    category.textContent = project.category;

    const title = document.createElement("h3");
    title.textContent = project.title;

    // 소개를 아직 안 쓴 작품은 빈칸 대신 준비 중이라고 보여 줌
    const description = document.createElement("p");
    description.textContent = project.description || "소개 준비 중";

    card.append(category, title, description);
    cardArea.append(card);
  }
}

function drawFilters() {
  filterArea.innerHTML = "";
  for (const category of categories) {
    const button = document.createElement("button");
    button.textContent = category;
    button.classList.toggle("selected", category === selectedCategory);
    button.addEventListener("click", () => {
      selectedCategory = category;
      drawFilters();
      drawCards();
    });
    filterArea.append(button);
  }
}

drawFilters();
drawCards();
