// 작품 목록임. 본 사이트랑 디자인 시안들이 전부 이 파일 하나를 같이 읽음
// link가 있으면 GitHub 링크가 붙고, 없으면 안 붙음
// 다 끝낸 작품만 올림. 만들다 만 건 끝나면 그때 추가함
const GITHUB_ALL = "https://github.com/StarCoder14?tab=repositories";
const REQUEST_FORM = "https://forms.gle/SMsaspsCmLP4WK1EA";

const projects = [
  { category: "AI", title: "자율주행 RC카", description: "미리 지도를 받지 않고, 달리면서 거리 센서로 지도를 그려 목적지까지 찾아가는 RC카. 시뮬레이터와 실제 차가 같은 코드를 씀. (팀 프로젝트)", link: "https://github.com/StarCoder14/Auto_DRIVING" },
  { category: "AI", title: "진화 시뮬레이터", description: "자연선택, 유전적 부동, 공진화, 종분화를 한 세계에서 이어진 사건으로 관찰하는 시뮬레이터. 후성유전이 있을 때와 없을 때를 비교함.", link: "" },
  { category: "AI", title: "AI 학습률 분석", description: "점화식과 등비수열로 본 인공지능 학습률 분석.", link: "https://github.com/StarCoder14/ai-learning-rate" },
  { category: "AI", title: "온라인 편가르기 시뮬레이션", description: "게임이론과 강화학습으로 본 온라인 편가르기 시뮬레이션.", link: "https://github.com/StarCoder14/simulating" },
  { category: "AI", title: "페르마 신호등", description: "페르마 포인트로 신호를 바꾸는 신호등 시뮬레이션.", link: "https://github.com/StarCoder14/fermat-traffic-light" },
  { category: "Data", title: "세계 기후 그래프 갤러리", description: "통합사회 수업에 쓰려고 만든 세계 기후 그래프 모음.", link: "" },
  { category: "Data", title: "접선 거리 시각화", description: "접선 거리 문제를 공식 대신 닮은 직각삼각형으로 푸는 풀이 영상. 그림만 봐도 따라올 수 있음.", link: "" },
  { category: "Data", title: "최단거리 넓이 시각화", description: "최단거리 넓이 문제 풀이 영상. 길이를 막대로 보여 줘서 언제 제일 짧은지 눈으로 바로 보임.", link: "" },
  { category: "Game", title: "다빈치코드 온라인", description: "2~4명이 브라우저에서 방을 만들어 하는 다빈치코드. 특수카드가 들어간 확장판과 AI 상대도 있음.", link: "" },
  { category: "Game", title: "ALGORITHM DEFENSE", description: "코딩 개념이 유닛이 되는 랜덤 디펜스 게임. 유닛 47종, 적 71종, 15스테이지. 부스에서 순위판을 붙여 운영함.", link: "https://github.com/StarCoder14/algorithm_defense" },
  { category: "Security", title: "비밀번호 측정기 연구", description: "회원가입 때 나오는 '강함' 표시가 진짜 안전한 비밀번호를 골라내는지, 측정기 두 개를 만들어 비교한 연구.", link: "" },
  { category: "Web", title: "반 대항 스포츠 대회 기록", description: "1학년 반 대항 스포츠 대회 기록 사이트. React와 Firebase로 만듦.", link: "https://github.com/StarCoder14/school-sports-cup" },
  { category: "Web", title: "자리 바꾸기", description: "교란 순열로 섞는 자리 바꾸기 사이트와 구슬 배팅 추첨 서버.", link: "https://github.com/StarCoder14/seat-changer" },
  { category: "Web", title: "디지털 라디오", description: "통합과학 신호와 센서 발표용 디지털 라디오 방송 서버.", link: "https://github.com/StarCoder14/digital-radio" },
  { category: "Web", title: "영어 지문 발표 도구", description: "단어장, 문장 확대, 문장 성분 표시가 되는 영어 지문 발표 프로그램.", link: "https://github.com/StarCoder14/english-presentation" },
];
