const subjects = {
  Mathematics: { color: "#6d64dc", initial: "M" },
  Science: { color: "#63adb1", initial: "S" },
  History: { color: "#e79a64", initial: "H" },
  Literature: { color: "#dc7f9b", initial: "L" },
  Geography: { color: "#56a88a", initial: "G" },
  Biology: { color: "#4da66b", initial: "B" },
  "Computer Science": { color: "#4b86d7", initial: "C" },
  Languages: { color: "#b86fd1", initial: "A" }
};

const seedCards = [
  { id: 1, subject: "Mathematics", question: "What is the Pythagorean theorem?", answer: "In a right triangle, a² + b² = c².", mark: "good" },
  { id: 2, subject: "Science", question: "What process do plants use to make food?", answer: "Photosynthesis.", mark: "good" },
  { id: 3, subject: "History", question: "In which year did World War II end?", answer: "1945.", mark: "missed" },
  { id: 4, subject: "Literature", question: "Who wrote Romeo and Juliet?", answer: "William Shakespeare.", mark: "good" },
  { id: 5, subject: "Mathematics", question: "What is the derivative of x²?", answer: "2x.", mark: "missed" },
  { id: 6, subject: "Geography", question: "What is the largest continent?", answer: "Asia.", mark: "missed" },
  { id: 7, subject: "Biology", question: "What is the basic unit of life?", answer: "The cell.", mark: "good" },
  { id: 8, subject: "Computer Science", question: "What does CPU stand for?", answer: "Central Processing Unit.", mark: "good" },
  { id: 9, subject: "Languages", question: "What is a word with the opposite meaning called?", answer: "An antonym.", mark: "missed" }
];

const savedCards = localStorage.getItem("studyCards");
let cards = savedCards ? JSON.parse(savedCards) : seedCards;
let daily = JSON.parse(localStorage.getItem("studyDaily") || '{"studied":0,"correct":0,"incorrect":0}');
let studyQueue = [];
let studyIndex = 0;
let showingAnswer = false;

function saveCards() {
  localStorage.setItem("studyCards", JSON.stringify(cards));
}

function switchTab(tab) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.dataset.view === tab));
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.tab === tab));
  document.querySelector("#page-title").textContent = tab === "today" ? "Today" : tab === "cards" ? "Flashcards" : "Progress";
  if (tab === "cards") renderCards();
  if (tab === "progress") renderProgress();
}

function renderSubjects() {
  const list = document.querySelector("#subject-list");
  list.innerHTML = Object.entries(subjects).map(([name, subject]) => {
    const count = cards.filter(card => card.subject === name).length;
    return `<article class="subject-row">
      <span class="subject-dot" style="background:${subject.color}">${subject.initial}</span>
      <span><strong>${name}</strong><small>${count} card${count === 1 ? "" : "s"}</small></span>
      <span class="subject-count">${count ? "Study" : "Empty"} ›</span>
    </article>`;
  }).join("");
}

function renderCards(query = "") {
  const normalized = query.trim().toLowerCase();
  const filtered = cards.filter(card =>
    `${card.question} ${card.answer} ${card.subject}`.toLowerCase().includes(normalized)
  );
  const list = document.querySelector("#card-list");
  list.innerHTML = filtered.length ? filtered.map(card => `
    <article class="card-row">
      <span class="tag">${card.subject}</span>
      <p>${escapeHtml(card.question)}</p>
      <small>${escapeHtml(card.answer)}</small>
    </article>
  `).join("") : `<article class="card-row"><p>No cards found</p><small>Try another search or add a new card.</small></article>`;
}

function renderProgress() {
  const total = daily.correct + daily.incorrect;
  const accuracy = total ? Math.round(daily.correct / total * 100) : 0;
  document.querySelector("#stat-studied").textContent = daily.studied;
  document.querySelector("#stat-accuracy").textContent = `${accuracy}%`;
  document.querySelector("#stat-streak").textContent = daily.studied ? "1" : "0";

  const week = [0, 4, 7, 3, 6, 0, 0];
  if (daily.studied) week[4] = Math.max(week[4], daily.studied);
  const labels = ["M", "T", "W", "T", "F", "S", "S"];
  document.querySelector("#week-chart").innerHTML = week.map((value, index) => `
    <div class="chart-day">
      <div class="chart-bar" style="height:${Math.max(8, value * 12)}px"></div>
      <small>${labels[index]}</small>
    </div>
  `).join("");
}

function updateGoal() {
  const target = 20;
  const percent = Math.min(100, Math.round(daily.studied / target * 100));
  document.querySelector("#goal-count").textContent = daily.studied;
  document.querySelector("#goal-target").textContent = target;
  document.querySelector("#goal-percent").textContent = `${percent}%`;
  document.querySelector("#progress-ring").style.setProperty("--progress", `${percent}%`);
  document.querySelector("#card-count").textContent = `${cards.length} card${cards.length === 1 ? "" : "s"}`;
  renderSubjects();
  renderProgress();
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function openStudy(reviewOnly = false) {
  studyQueue = reviewOnly ? cards.filter(card => card.mark === "missed") : [...cards];
  if (!studyQueue.length) {
    alert(reviewOnly ? "No cards need review." : "Add a card before starting.");
    return;
  }
  studyIndex = 0;
  showingAnswer = false;
  document.querySelector("#study-dialog").showModal();
  showCurrentCard();
}

function showCurrentCard() {
  const card = studyQueue[studyIndex];
  document.querySelector("#study-progress").textContent = `${studyIndex + 1} / ${studyQueue.length}`;
  document.querySelector("#flashcard-label").textContent = "Question";
  document.querySelector("#flashcard-text").textContent = card.question;
  document.querySelector("#flip-hint").textContent = "Tap to reveal answer";
  showingAnswer = false;
}

document.querySelectorAll("[data-tab]").forEach(button => {
  button.addEventListener("click", () => switchTab(button.dataset.tab));
});

document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    if (action === "add-card") document.querySelector("#card-dialog").showModal();
    if (action === "close-dialog") document.querySelector("#card-dialog").close();
    if (action === "close-study") document.querySelector("#study-dialog").close();
    if (action === "study") openStudy(false);
    if (action === "review") openStudy(true);
    if (action === "cards") switchTab("cards");
  });
});

document.querySelector("#search-input").addEventListener("input", event => renderCards(event.target.value));

document.querySelector("#card-form").addEventListener("submit", event => {
  event.preventDefault();
  const card = {
    id: Date.now(),
    subject: document.querySelector("#card-subject").value,
    question: document.querySelector("#card-question").value.trim(),
    answer: document.querySelector("#card-answer").value.trim(),
    mark: "missed"
  };
  if (!card.question || !card.answer) return;
  cards.unshift(card);
  saveCards();
  event.target.reset();
  document.querySelector("#card-dialog").close();
  updateGoal();
  renderCards(document.querySelector("#search-input").value);
});

document.querySelector("#flashcard").addEventListener("click", () => {
  const card = studyQueue[studyIndex];
  if (!card) return;
  showingAnswer = !showingAnswer;
  document.querySelector("#flashcard-label").textContent = showingAnswer ? "Answer" : "Question";
  document.querySelector("#flashcard-text").textContent = showingAnswer ? card.answer : card.question;
  document.querySelector("#flip-hint").textContent = showingAnswer ? "Tap to see the question" : "Tap to reveal answer";
});

document.querySelectorAll("[data-grade]").forEach(button => {
  button.addEventListener("click", () => {
    const grade = button.dataset.grade;
    const card = studyQueue[studyIndex];
    card.mark = grade;
    daily.studied += 1;
    daily[grade === "good" ? "correct" : "incorrect"] += 1;
    localStorage.setItem("studyDaily", JSON.stringify(daily));
    saveCards();
    studyIndex += 1;
    if (studyIndex >= studyQueue.length) {
      document.querySelector("#study-dialog").close();
      updateGoal();
      return;
    }
    showCurrentCard();
  });
});

updateGoal();
