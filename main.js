// 작품 데이터(projects)는 projects.js에 있음. 여기서는 화면에 그리기만 함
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

    if (project.link) {
      const link = document.createElement("a");
      link.className = "card-link";
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "GitHub에서 보기";
      card.append(link);
    }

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
