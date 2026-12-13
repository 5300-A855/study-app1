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

const subjectKeys = {
  Mathematics: "mathematics",
  Science: "science",
  History: "history",
  Literature: "literature",
  Geography: "geography",
  Biology: "biology",
  "Computer Science": "computerScience",
  Languages: "languages"
};

const translations = {
  en: {
    appName: "My Study App", greeting: "Good morning", today: "Today", dailyGoal: "Daily goal", study: "Study",
    flashcards: "Flashcards", quickReview: "Quick review", reviewMarked: "Review marked cards",
    subjects: "Subjects", viewAll: "View all", searchCards: "Search cards", studied: "Studied",
    cards: "cards", cardLibrary: "Cards", accuracy: "Accuracy", todayLower: "today", streak: "Streak", days: "days",
    weeklyActivity: "Weekly activity", progress: "Progress", addFlashcard: "Add a flashcard",
    close: "Close", subject: "Subject", question: "Question", answer: "Answer",
    questionPlaceholder: "What do you want to remember?", answerPlaceholder: "Enter the answer",
    addCard: "Add card", tapReveal: "Tap to reveal answer", tapQuestion: "Tap to see the question",
    again: "Again", gotIt: "Got it", settings: "Settings", language: "Language", theme: "Theme",
    light: "Light", dark: "Dark", accentColor: "Accent color", purple: "Purple", blue: "Blue",
    green: "Green", rose: "Rose", dailyReminder: "Daily study reminder",
    reminderDescription: "Get a notification at your chosen time", reminderTime: "Reminder time",
    saveSettings: "Save settings", savingSettings: "Saving settings and reminder…",
    oneCard: "{count} card", manyCards: "{count} cards",
    studySubject: "Study", emptySubject: "Empty", noCards: "No cards found",
    noCardsHint: "Try another search or add a new card.", noReview: "No cards need review.",
    addBeforeStudy: "Add a card before starting.", questionLabel: "Question", answerLabel: "Answer",
    alarmScheduled: "Daily reminder set for {time}.", alarmDisabled: "Daily reminder is off.",
    alarmNativeOnly: "To schedule reminders, use the installed Android app.",
    permissionDenied: "Notification permission is off. Allow notifications in Android settings, then save again.",
    alarmApproximate: "Reminder saved; Android may deliver it a little later unless exact alarms are allowed.",
    alarmFailure: "Could not schedule the reminder. Please try again.",
    reminderTitle: "Study time", reminderBody: "Your daily study reminder is here.",
    mathematics: "Mathematics", science: "Science", history: "History", literature: "Literature",
    geography: "Geography", biology: "Biology", computerScience: "Computer Science", languages: "Languages"
  },
  bn: {
    appName: "আমার পড়াশোনার অ্যাপ", greeting: "শুভ সকাল", today: "আজ", dailyGoal: "দৈনিক লক্ষ্য", study: "পড়াশোনা",
    flashcards: "ফ্ল্যাশকার্ড", quickReview: "দ্রুত পুনরালোচনা", reviewMarked: "চিহ্নিত কার্ডগুলো দেখুন",
    subjects: "বিষয়সমূহ", viewAll: "সব দেখুন", searchCards: "কার্ড খুঁজুন", studied: "পড়া হয়েছে",
    cards: "টি কার্ড", cardLibrary: "কার্ডসমূহ", accuracy: "সঠিকতার হার", todayLower: "আজ", streak: "ধারাবাহিকতা", days: "দিন",
    weeklyActivity: "সাপ্তাহিক কার্যকলাপ", progress: "অগ্রগতি", addFlashcard: "ফ্ল্যাশকার্ড যোগ করুন",
    close: "বন্ধ করুন", subject: "বিষয়", question: "প্রশ্ন", answer: "উত্তর",
    questionPlaceholder: "কী মনে রাখতে চান?", answerPlaceholder: "উত্তর লিখুন",
    addCard: "কার্ড যোগ করুন", tapReveal: "উত্তর দেখতে চাপ দিন", tapQuestion: "প্রশ্ন দেখতে চাপ দিন",
    again: "আবার", gotIt: "পেরেছি", settings: "সেটিংস", language: "ভাষা", theme: "থিম",
    light: "হালকা", dark: "গাঢ়", accentColor: "প্রধান রং", purple: "বেগুনি", blue: "নীল",
    green: "সবুজ", rose: "গোলাপি", dailyReminder: "প্রতিদিনের পড়ার অ্যালার্ম",
    reminderDescription: "নির্বাচিত সময়ে বিজ্ঞপ্তি পান", reminderTime: "অ্যালার্মের সময়",
    saveSettings: "সেটিংস সংরক্ষণ", savingSettings: "সেটিংস ও অ্যালার্ম সংরক্ষণ হচ্ছে…",
    oneCard: "{count}টি কার্ড", manyCards: "{count}টি কার্ড",
    studySubject: "পড়ুন", emptySubject: "খালি", noCards: "কোনো কার্ড পাওয়া যায়নি",
    noCardsHint: "অন্য কিছু খুঁজুন অথবা নতুন কার্ড যোগ করুন।", noReview: "পুনরালোচনার জন্য কোনো কার্ড নেই।",
    addBeforeStudy: "শুরু করার আগে একটি কার্ড যোগ করুন।", questionLabel: "প্রশ্ন", answerLabel: "উত্তর",
    alarmScheduled: "প্রতিদিনের অ্যালার্ম {time}-এ সেট করা হয়েছে।", alarmDisabled: "দৈনিক অ্যালার্ম বন্ধ।",
    alarmNativeOnly: "অ্যালার্ম সেট করতে ইনস্টল করা Android অ্যাপ ব্যবহার করুন।",
    permissionDenied: "বিজ্ঞপ্তির অনুমতি বন্ধ। Android সেটিংসে অনুমতি দিয়ে আবার সংরক্ষণ করুন।",
    alarmApproximate: "অ্যালার্ম সেট হয়েছে; সঠিক অ্যালার্মের অনুমতি না থাকলে Android কিছুটা দেরিতে দিতে পারে।",
    alarmFailure: "অ্যালার্ম সেট করা যায়নি। আবার চেষ্টা করুন।",
    reminderTitle: "পড়ার সময়", reminderBody: "আপনার প্রতিদিনের পড়ার অ্যালার্ম।",
    mathematics: "গণিত", science: "বিজ্ঞান", history: "ইতিহাস", literature: "সাহিত্য",
    geography: "ভূগোল", biology: "জীববিজ্ঞান", computerScience: "কম্পিউটার বিজ্ঞান", languages: "ভাষা"
  }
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
let settings = JSON.parse(localStorage.getItem("studySettings") || '{"language":"en","theme":"light","accent":"purple","alarmEnabled":false,"alarmTime":"19:00"}');
let studyQueue = [];
let studyIndex = 0;
let showingAnswer = false;
const alarmNotificationId = 53001;
let localNotificationsPlugin;

function t(key) {
  return translations[settings.language]?.[key] || translations.en[key] || key;
}

function subjectName(name) {
  return t(subjectKeys[name] || name);
}

function applySettings() {
  const root = document.documentElement;
  root.lang = settings.language === "bn" ? "bn" : "en";
  root.dataset.theme = settings.theme;
  root.dataset.accent = settings.accent;
  document.querySelector('meta[name="theme-color"]').content = settings.theme === "dark" ? "#171922" : "#f6f7fb";
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-subject]").forEach(option => {
    option.textContent = subjectName(option.dataset.subject);
  });
  document.querySelector("#language-setting").value = settings.language;
  document.querySelector("#theme-setting").value = settings.theme;
  document.querySelector("#accent-setting").value = settings.accent;
  document.querySelector("#alarm-enabled").checked = settings.alarmEnabled;
  document.querySelector("#alarm-time").value = settings.alarmTime;
  document.querySelector("#flashcard-label").textContent = t("questionLabel");
  document.querySelector("#flip-hint").textContent = t("tapReveal");
  updateGoal();
  if (document.querySelector("#cards-view").classList.contains("active")) {
    renderCards(document.querySelector("#search-input").value);
  }
}

function saveCards() {
  localStorage.setItem("studyCards", JSON.stringify(cards));
}

function switchTab(tab) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.dataset.view === tab));
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.tab === tab));
  document.querySelector("#page-title").textContent = t(tab === "today" ? "today" : tab === "cards" ? "flashcards" : "progress");
  if (tab === "cards") renderCards();
  if (tab === "progress") renderProgress();
}

function renderSubjects() {
  const list = document.querySelector("#subject-list");
  list.innerHTML = Object.entries(subjects).map(([name, subject]) => {
    const count = cards.filter(card => card.subject === name).length;
    return `<article class="subject-row">
      <span class="subject-dot" style="background:${subject.color}">${subject.initial}</span>
      <span><strong>${subjectName(name)}</strong><small>${t(count === 1 ? "oneCard" : "manyCards").replace("{count}", count)}</small></span>
      <span class="subject-count">${count ? t("studySubject") : t("emptySubject")} ›</span>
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
      <span class="tag">${subjectName(card.subject)}</span>
      <p>${escapeHtml(card.question)}</p>
      <small>${escapeHtml(card.answer)}</small>
    </article>
  `).join("") : `<article class="card-row"><p>${t("noCards")}</p><small>${t("noCardsHint")}</small></article>`;
}

function renderProgress() {
  const total = daily.correct + daily.incorrect;
  const accuracy = total ? Math.round(daily.correct / total * 100) : 0;
  document.querySelector("#stat-studied").textContent = daily.studied;
  document.querySelector("#stat-accuracy").textContent = `${accuracy}%`;
  document.querySelector("#stat-streak").textContent = daily.studied ? "1" : "0";

  const week = [0, 4, 7, 3, 6, 0, 0];
  if (daily.studied) week[4] = Math.max(week[4], daily.studied);
  const locale = settings.language === "bn" ? "bn-BD" : "en";
  const labels = Array.from({ length: 7 }, (_, index) => {
    const day = new Date();
    day.setDate(day.getDate() - (6 - index));
    return new Intl.DateTimeFormat(locale, { weekday: "short" }).format(day);
  });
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
  document.querySelector("#card-count").textContent = t(cards.length === 1 ? "oneCard" : "manyCards").replace("{count}", cards.length);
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
    alert(reviewOnly ? t("noReview") : t("addBeforeStudy"));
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
  document.querySelector("#flashcard-label").textContent = t("questionLabel");
  document.querySelector("#flashcard-text").textContent = card.question;
  document.querySelector("#flip-hint").textContent = t("tapReveal");
  showingAnswer = false;
}

function getLocalNotifications() {
  const capacitor = window.Capacitor;
  if (!capacitor?.isNativePlatform?.()) return null;
  if (!localNotificationsPlugin) {
    localNotificationsPlugin = capacitor.Plugins?.LocalNotifications
      || capacitor.registerPlugin("LocalNotifications");
  }
  return localNotificationsPlugin;
}

async function updateDailyReminder() {
  const notifications = getLocalNotifications();
  if (!notifications) return settings.alarmEnabled ? t("alarmNativeOnly") : t("alarmDisabled");

  await notifications.cancel({ notifications: [{ id: alarmNotificationId }] });
  if (!settings.alarmEnabled) return t("alarmDisabled");

  let permission = await notifications.checkPermissions();
  if (permission.display !== "granted") {
    permission = await notifications.requestPermissions();
  }
  if (permission.display !== "granted") return t("permissionDenied");

  let exactAlarmAllowed = true;
  const isAndroid = window.Capacitor?.getPlatform?.() === "android";
  if (isAndroid && typeof notifications.checkExactNotificationSetting === "function") {
    let exactPermission = await notifications.checkExactNotificationSetting();
    if (exactPermission.exactAlarm !== "granted") {
      exactPermission = await notifications.changeExactNotificationSetting();
    }
    exactAlarmAllowed = exactPermission.exactAlarm === "granted";
  }

  const [hours, minutes] = settings.alarmTime.split(":").map(Number);
  const at = new Date();
  at.setHours(hours, minutes, 0, 0);
  if (at.getTime() <= Date.now()) at.setDate(at.getDate() + 1);

  await notifications.schedule({
    notifications: [{
      id: alarmNotificationId,
      title: t("reminderTitle"),
      body: t("reminderBody"),
      schedule: { at, repeats: true },
      extra: { type: "daily-study-reminder" }
    }]
  });

  return exactAlarmAllowed
    ? t("alarmScheduled").replace("{time}", settings.alarmTime)
    : t("alarmApproximate");
}

function openSettings() {
  document.querySelector("#alarm-status").textContent = "";
  document.querySelector("#settings-dialog").showModal();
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
    if (action === "open-settings") openSettings();
    if (action === "close-settings") document.querySelector("#settings-dialog").close();
    if (action === "study") openStudy(false);
    if (action === "review") openStudy(true);
    if (action === "cards") switchTab("cards");
  });
});

document.querySelector("#search-input").addEventListener("input", event => renderCards(event.target.value));

document.querySelector("#settings-form").addEventListener("submit", async event => {
  event.preventDefault();
  settings = {
    language: document.querySelector("#language-setting").value,
    theme: document.querySelector("#theme-setting").value,
    accent: document.querySelector("#accent-setting").value,
    alarmEnabled: document.querySelector("#alarm-enabled").checked,
    alarmTime: document.querySelector("#alarm-time").value
  };
  localStorage.setItem("studySettings", JSON.stringify(settings));
  applySettings();

  const status = document.querySelector("#alarm-status");
  status.textContent = t("savingSettings");
  try {
    status.textContent = await updateDailyReminder();
  } catch (error) {
    console.error("Could not update daily study reminder:", error);
    status.textContent = t("alarmFailure");
  }
});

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
  document.querySelector("#flashcard-label").textContent = showingAnswer ? t("answerLabel") : t("questionLabel");
  document.querySelector("#flashcard-text").textContent = showingAnswer ? card.answer : card.question;
  document.querySelector("#flip-hint").textContent = showingAnswer ? t("tapQuestion") : t("tapReveal");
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

applySettings();
