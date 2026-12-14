const builtInSubjects = {
  Mathematics: { color: "#6d64dc", initial: "M" },
  Science: { color: "#63adb1", initial: "S" },
  History: { color: "#e79a64", initial: "H" },
  Literature: { color: "#dc7f9b", initial: "L" },
  Geography: { color: "#56a88a", initial: "G" },
  Biology: { color: "#4da66b", initial: "B" },
  "Computer Science": { color: "#4b86d7", initial: "C" },
  Languages: { color: "#b86fd1", initial: "A" }
};

const subjectColorPalette = {
  purple: "#6d64dc",
  teal: "#63adb1",
  orange: "#e79a64",
  rose: "#dc7f9b",
  green: "#56a88a",
  blue: "#4b86d7"
};
const storedCustomSubjects = JSON.parse(localStorage.getItem("studySubjects") || "[]");
let customSubjects = Array.isArray(storedCustomSubjects) ? storedCustomSubjects : [];
const subjects = Object.assign(Object.create(null), builtInSubjects);
customSubjects = customSubjects.filter(subject =>
  subject && typeof subject.name === "string" && subject.name.trim()
  && typeof subject.color === "string" && /^#[0-9a-f]{6}$/i.test(subject.color)
);
customSubjects.forEach(subject => {
  if (!Object.keys(subjects).some(name => name.toLocaleLowerCase() === subject.name.toLocaleLowerCase())) {
    subjects[subject.name] = { color: subject.color, initial: Array.from(subject.name.trim())[0].toLocaleUpperCase() };
  }
});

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
    subjects: "Subjects", viewAll: "View all", addSubject: "Add subject", addSubjectQuick: "+ Add subject", subjectName: "Subject name",
    subjectNamePlaceholder: "e.g. Physics", subjectNameRequired: "Enter a subject name.",
    subjectColor: "Color", saveSubject: "Save subject",
    duplicateSubject: "A subject with this name already exists.", allSubjects: "All subjects",
    filterSubjects: "Filter by subject", studySelection: "Study selection", selectCard: "Select card",
    deleteCard: "Delete card",
    deleteConfirm: "Delete this flashcard?", teal: "Teal", orange: "Orange",
    searchCards: "Search cards", studied: "Studied",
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
    reminderRingtone: "Reminder ringtone",
    defaultRingtone: "Device default", chimeRingtone: "Gentle chime", testNotification: "Send test notification",
    importedRingtone: "Imported ringtone", importRingtone: "Import from device",
    noImportedRingtone: "No ringtone imported", importRingtoneNativeOnly: "Import ringtones in the installed Android app.",
    ringtoneImported: "Imported {name}. Save settings to use it.",
    ringtoneImportCancelled: "Ringtone selection cancelled.",
    ringtoneImportFailed: "Could not import that ringtone. Please select an audio file stored on this device.",
    oneCard: "{count} card", manyCards: "{count} cards",
    studySubject: "Study", emptySubject: "Empty", noCards: "No cards found",
    noCardsHint: "Try another search or add a new card.", noReview: "No cards need review.",
    addBeforeStudy: "Add a card before starting.", questionLabel: "Question", answerLabel: "Answer",
    alarmScheduled: "Daily reminder set for {time}.", alarmDisabled: "Daily reminder is off.",
    alarmNativeOnly: "To schedule reminders, use the installed Android app.",
    permissionDenied: "Notification permission is off. Allow notifications in Android settings, then save again.",
    alarmApproximate: "Reminder saved; Android may deliver it a little later unless exact alarms are allowed.",
    alarmFailure: "Could not schedule the reminder. Please try again.",
    testNotificationSent: "Test notification sent. Check your notification tray.",
    testNotificationFailure: "Could not send a test notification. Please check notification permission.",
    testNotificationNativeOnly: "Test notifications are available in the installed Android app.",
    reminderTitle: "Study time", reminderBody: "Your daily study reminder is here.",
    mathematics: "Mathematics", science: "Science", history: "History", literature: "Literature",
    geography: "Geography", biology: "Biology", computerScience: "Computer Science", languages: "Languages"
  },
  bn: {
    appName: "আমার পড়াশোনার অ্যাপ", greeting: "শুভ সকাল", today: "আজ", dailyGoal: "দৈনিক লক্ষ্য", study: "পড়াশোনা",
    flashcards: "ফ্ল্যাশকার্ড", quickReview: "দ্রুত পুনরালোচনা", reviewMarked: "চিহ্নিত কার্ডগুলো দেখুন",
    subjects: "বিষয়সমূহ", viewAll: "সব দেখুন", addSubject: "বিষয় যোগ করুন",
    addSubjectQuick: "+ বিষয় যোগ করুন", subjectName: "বিষয়ের নাম",
    subjectNamePlaceholder: "যেমন: পদার্থবিজ্ঞান", subjectNameRequired: "একটি বিষয়ের নাম লিখুন।",
    subjectColor: "রং", saveSubject: "বিষয় সংরক্ষণ",
    duplicateSubject: "এই নামে একটি বিষয় ইতিমধ্যে আছে।", allSubjects: "সব বিষয়",
    filterSubjects: "বিষয় অনুযায়ী বাছুন", studySelection: "নির্বাচিতগুলো পড়ুন",
    selectCard: "কার্ড নির্বাচন করুন", deleteCard: "কার্ড মুছুন",
    deleteConfirm: "এই ফ্ল্যাশকার্ডটি মুছবেন?", teal: "টিল", orange: "কমলা",
    searchCards: "কার্ড খুঁজুন", studied: "পড়া হয়েছে",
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
    reminderRingtone: "অ্যালার্মের রিংটোন",
    defaultRingtone: "ডিভাইসের ডিফল্ট", chimeRingtone: "মৃদু ঘণ্টাধ্বনি", testNotification: "পরীক্ষামূলক বিজ্ঞপ্তি পাঠান",
    importedRingtone: "আমদানি করা রিংটোন", importRingtone: "ডিভাইস থেকে আমদানি করুন",
    noImportedRingtone: "কোনো রিংটোন আমদানি করা হয়নি", importRingtoneNativeOnly: "ইনস্টল করা Android অ্যাপে রিংটোন আমদানি করুন।",
    ringtoneImported: "{name} আমদানি হয়েছে। ব্যবহার করতে সেটিংস সংরক্ষণ করুন।",
    ringtoneImportCancelled: "রিংটোন নির্বাচন বাতিল হয়েছে।",
    ringtoneImportFailed: "রিংটোন আমদানি করা যায়নি। ডিভাইসে থাকা একটি অডিও ফাইল নির্বাচন করুন।",
    oneCard: "{count}টি কার্ড", manyCards: "{count}টি কার্ড",
    studySubject: "পড়ুন", emptySubject: "খালি", noCards: "কোনো কার্ড পাওয়া যায়নি",
    noCardsHint: "অন্য কিছু খুঁজুন অথবা নতুন কার্ড যোগ করুন।", noReview: "পুনরালোচনার জন্য কোনো কার্ড নেই।",
    addBeforeStudy: "শুরু করার আগে একটি কার্ড যোগ করুন।", questionLabel: "প্রশ্ন", answerLabel: "উত্তর",
    alarmScheduled: "প্রতিদিনের অ্যালার্ম {time}-এ সেট করা হয়েছে।", alarmDisabled: "দৈনিক অ্যালার্ম বন্ধ।",
    alarmNativeOnly: "অ্যালার্ম সেট করতে ইনস্টল করা Android অ্যাপ ব্যবহার করুন।",
    permissionDenied: "বিজ্ঞপ্তির অনুমতি বন্ধ। Android সেটিংসে অনুমতি দিয়ে আবার সংরক্ষণ করুন।",
    alarmApproximate: "অ্যালার্ম সেট হয়েছে; সঠিক অ্যালার্মের অনুমতি না থাকলে Android কিছুটা দেরিতে দিতে পারে।",
    alarmFailure: "অ্যালার্ম সেট করা যায়নি। আবার চেষ্টা করুন।",
    testNotificationSent: "পরীক্ষামূলক বিজ্ঞপ্তি পাঠানো হয়েছে। বিজ্ঞপ্তি ট্রে দেখুন।",
    testNotificationFailure: "পরীক্ষামূলক বিজ্ঞপ্তি পাঠানো যায়নি। বিজ্ঞপ্তির অনুমতি পরীক্ষা করুন।",
    testNotificationNativeOnly: "পরীক্ষামূলক বিজ্ঞপ্তি ইনস্টল করা Android অ্যাপে পাওয়া যাবে।",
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
let settings = Object.assign({
  language: "en", theme: "light", accent: "purple", alarmEnabled: false, alarmTime: "19:00", alarmRingtone: "default"
}, JSON.parse(localStorage.getItem("studySettings") || "{}"));
if (!["default", "chime", "custom"].includes(settings.alarmRingtone)) settings.alarmRingtone = "default";
if (settings.alarmRingtone === "custom" && !settings.customRingtoneChannelId) settings.alarmRingtone = "default";
let studyQueue = [];
const selectedCardIds = new Set();
let studyIndex = 0;
let showingAnswer = false;
const alarmNotificationId = 53001;
const testNotificationId = 53002;
const notificationChannelPrefix = "study-reminders";
let localNotificationsPlugin;

function t(key) {
  return translations[settings.language]?.[key] || translations.en[key] || key;
}

function subjectName(name) {
  return Object.prototype.hasOwnProperty.call(subjectKeys, name) ? t(subjectKeys[name]) : name;
}

function updateSubjectControls() {
  const cardSelect = document.querySelector("#card-subject");
  const filterSelect = document.querySelector("#subject-filter");
  const selectedCardSubject = cardSelect.value;
  const selectedFilterSubject = filterSelect.value;

  cardSelect.replaceChildren();
  filterSelect.replaceChildren();

  const allOption = document.createElement("option");
  allOption.value = "";
  allOption.textContent = t("allSubjects");
  filterSelect.append(allOption);

  Object.keys(subjects).forEach(name => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = subjectName(name);
    cardSelect.append(option);

    const filterOption = document.createElement("option");
    filterOption.value = name;
    filterOption.textContent = subjectName(name);
    filterSelect.append(filterOption);
  });

  if (Object.hasOwn(subjects, selectedCardSubject)) cardSelect.value = selectedCardSubject;
  if (selectedFilterSubject && Object.hasOwn(subjects, selectedFilterSubject)) {
    filterSelect.value = selectedFilterSubject;
  } else {
    filterSelect.value = "";
  }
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
  updateSubjectControls();
  document.querySelector("#language-setting").value = settings.language;
  document.querySelector("#theme-setting").value = settings.theme;
  document.querySelector("#accent-setting").value = settings.accent;
  document.querySelector("#alarm-enabled").checked = settings.alarmEnabled;
  document.querySelector("#alarm-time").value = settings.alarmTime;
  document.querySelector("#alarm-ringtone").value = settings.alarmRingtone;
  document.querySelector("#imported-ringtone-name").textContent = settings.customRingtoneName || t("noImportedRingtone");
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
  list.replaceChildren();
  Object.entries(subjects).forEach(([name, subject]) => {
    const count = cards.filter(card => card.subject === name).length;
    const row = document.createElement("button");
    row.type = "button";
    row.className = "subject-row";
    row.setAttribute("aria-label", `${subjectName(name)}: ${t("studySubject")}`);

    const dot = document.createElement("span");
    dot.className = "subject-dot";
    dot.style.backgroundColor = subject.color;
    dot.textContent = subject.initial;

    const details = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = subjectName(name);
    const countLabel = document.createElement("small");
    countLabel.textContent = t(count === 1 ? "oneCard" : "manyCards").replace("{count}", count);
    details.append(title, countLabel);

    const studyLabel = document.createElement("span");
    studyLabel.className = "subject-count";
    studyLabel.textContent = `${count ? t("studySubject") : t("emptySubject")} ›`;
    row.append(dot, details, studyLabel);
    row.addEventListener("click", () => {
      switchTab("cards");
      document.querySelector("#subject-filter").value = name;
      document.querySelector("#card-subject").value = name;
      renderCards();
    });
    list.append(row);
  });
}

function getFilteredCards(query = document.querySelector("#search-input").value,
  selectedSubject = document.querySelector("#subject-filter").value) {
  const normalized = query.trim().toLowerCase();
  return cards.filter(card =>
    (!selectedSubject || card.subject === selectedSubject)
    && `${card.question} ${card.answer} ${card.subject} ${subjectName(card.subject)}`.toLowerCase().includes(normalized)
  );
}

function renderCards(query = document.querySelector("#search-input").value) {
  const filtered = getFilteredCards(query);
  const list = document.querySelector("#card-list");
  list.replaceChildren();
  updateSelectionCount();
  if (!filtered.length) {
    const empty = document.createElement("article");
    empty.className = "card-row";
    const message = document.createElement("p");
    message.textContent = t("noCards");
    const hint = document.createElement("small");
    hint.textContent = t("noCardsHint");
    empty.append(message, hint);
    list.append(empty);
    return;
  }

  filtered.forEach(card => {
    const row = document.createElement("article");
    row.className = "card-row";
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = subjectName(card.subject);
    const question = document.createElement("p");
    question.textContent = card.question;
    const answer = document.createElement("small");
    answer.textContent = card.answer;
    const selectLabel = document.createElement("label");
    selectLabel.className = "card-select-label";
    const select = document.createElement("input");
    select.type = "checkbox";
    select.className = "card-select";
    select.dataset.selectCard = String(card.id);
    select.checked = selectedCardIds.has(String(card.id));
    select.setAttribute("aria-label", t("selectCard"));
    selectLabel.append(select);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-card";
    remove.dataset.deleteCard = String(card.id);
    remove.textContent = "×";
    remove.setAttribute("aria-label", t("deleteCard"));
    row.append(tag, question, answer, selectLabel, remove);
    list.append(row);
  });
}

function updateSelectionCount() {
  const count = selectedCardIds.size;
  document.querySelector("#selection-count").textContent = count ? `(${count})` : "";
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

function openStudy(reviewOnly = false, useManualSelection = false) {
  const manuallySelected = useManualSelection
    ? cards.filter(card => selectedCardIds.has(String(card.id)))
    : [];
  const selection = manuallySelected.length ? manuallySelected : getFilteredCards();
  studyQueue = reviewOnly ? selection.filter(card => card.mark === "missed") : selection;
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

function getReminderChannelId() {
  if (settings.alarmRingtone === "custom") return settings.customRingtoneChannelId;
  return `${notificationChannelPrefix}-${settings.alarmRingtone}`;
}

async function ensureReminderChannel(notifications) {
  if (settings.alarmRingtone === "custom") return;
  if (window.Capacitor?.getPlatform?.() !== "android" || typeof notifications.createChannel !== "function") return;
  const channel = {
    id: getReminderChannelId(),
    name: t("dailyReminder"),
    description: t("reminderDescription"),
    importance: 4
  };
  if (settings.alarmRingtone === "chime") channel.sound = "study_chime.wav";
  await notifications.createChannel(channel);
}

async function importRingtone() {
  const capacitor = window.Capacitor;
  const picker = capacitor?.isNativePlatform?.()
    ? capacitor.Plugins?.RingtonePicker || capacitor.registerPlugin("RingtonePicker")
    : null;
  if (!picker) {
    document.querySelector("#alarm-status").textContent = t("importRingtoneNativeOnly");
    return;
  }

  const status = document.querySelector("#alarm-status");
  status.textContent = t("savingSettings");
  try {
    const result = await picker.pickRingtone();
    if (result.cancelled) {
      status.textContent = t("ringtoneImportCancelled");
      return;
    }
    settings = {
      ...settings,
      alarmRingtone: "custom",
      customRingtoneName: result.name,
      customRingtoneChannelId: result.channelId
    };
    localStorage.setItem("studySettings", JSON.stringify(settings));
    applySettings();
    status.textContent = t("ringtoneImported").replace("{name}", result.name);
  } catch (error) {
    console.error("Could not import study reminder ringtone:", error);
    status.textContent = t("ringtoneImportFailed");
  }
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

  await ensureReminderChannel(notifications);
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
      channelId: getReminderChannelId(),
      extra: { type: "daily-study-reminder" }
    }]
  });

  return exactAlarmAllowed
    ? t("alarmScheduled").replace("{time}", settings.alarmTime)
    : t("alarmApproximate");
}

async function sendTestNotification() {
  const notifications = getLocalNotifications();
  if (!notifications) throw new Error(t("alarmNativeOnly"));

  let permission = await notifications.checkPermissions();
  if (permission.display !== "granted") permission = await notifications.requestPermissions();
  if (permission.display !== "granted") throw new Error(t("permissionDenied"));

  await ensureReminderChannel(notifications);
  await notifications.schedule({
    notifications: [{
      id: testNotificationId,
      title: t("reminderTitle"),
      body: t("reminderBody"),
      schedule: { at: new Date(Date.now() + 1000) },
      channelId: getReminderChannelId(),
      extra: { type: "study-reminder-test" }
    }]
  });
}

function openSettings() {
  document.querySelector("#alarm-status").textContent = "";
  document.querySelector("#settings-dialog").showModal();
}

function openAddSubject() {
  document.querySelector("#subject-status").textContent = "";
  document.querySelector("#subject-dialog").showModal();
  document.querySelector("#subject-name").focus();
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
    if (action === "import-ringtone") importRingtone();
    if (action === "test-notification") {
      const status = document.querySelector("#alarm-status");
      status.textContent = t("savingSettings");
      sendTestNotification().then(() => {
        status.textContent = t("testNotificationSent");
      }).catch(error => {
        console.error("Could not send study reminder test notification:", error);
        if (error.message === t("alarmNativeOnly")) status.textContent = t("testNotificationNativeOnly");
        else if (error.message === t("permissionDenied")) status.textContent = t("permissionDenied");
        else status.textContent = t("testNotificationFailure");
      });
    }
    if (action === "add-subject") openAddSubject();
    if (action === "close-subject-dialog") document.querySelector("#subject-dialog").close();
    if (action === "study") openStudy(false);
    if (action === "study-selection") openStudy(false, true);
    if (action === "review") openStudy(true);
    if (action === "cards") switchTab("cards");
  });
});

document.querySelector("#search-input").addEventListener("input", event => renderCards(event.target.value));
document.querySelector("#subject-filter").addEventListener("change", event => {
  if (event.target.value) document.querySelector("#card-subject").value = event.target.value;
  renderCards();
});

document.querySelector("#subject-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.querySelector("#subject-name").value.trim();
  const normalizedName = name.toLocaleLowerCase();
  const alreadyExists = Object.keys(subjects).some(subject => subject.toLocaleLowerCase() === normalizedName);
  if (!name) {
    document.querySelector("#subject-status").textContent = t("subjectNameRequired");
    return;
  }
  if (alreadyExists) {
    document.querySelector("#subject-status").textContent = t("duplicateSubject");
    return;
  }

  const color = subjectColorPalette[document.querySelector("#subject-color").value];
  if (!color) return;
  const subject = { name, color, initial: Array.from(name)[0].toLocaleUpperCase() };
  customSubjects.push({ name, color });
  subjects[name] = { color: subject.color, initial: subject.initial };
  localStorage.setItem("studySubjects", JSON.stringify(customSubjects));
  updateSubjectControls();
  document.querySelector("#card-subject").value = name;
  event.target.reset();
  document.querySelector("#subject-dialog").close();
  updateGoal();
});

document.querySelector("#settings-form").addEventListener("submit", async event => {
  event.preventDefault();
  settings = {
    ...settings,
    language: document.querySelector("#language-setting").value,
    theme: document.querySelector("#theme-setting").value,
    accent: document.querySelector("#accent-setting").value,
    alarmEnabled: document.querySelector("#alarm-enabled").checked,
    alarmTime: document.querySelector("#alarm-time").value,
    alarmRingtone: document.querySelector("#alarm-ringtone").value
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
  document.querySelector("#card-subject").value = card.subject;
  document.querySelector("#card-dialog").close();
  updateGoal();
  renderCards(document.querySelector("#search-input").value);
});

document.querySelector("#card-list").addEventListener("click", event => {
  const remove = event.target.closest("[data-delete-card]");
  if (!remove || !window.confirm(t("deleteConfirm"))) return;
  cards = cards.filter(card => String(card.id) !== remove.dataset.deleteCard);
  selectedCardIds.delete(remove.dataset.deleteCard);
  saveCards();
  updateGoal();
  renderCards();
});

document.querySelector("#card-list").addEventListener("change", event => {
  const checkbox = event.target.closest("[data-select-card]");
  if (!checkbox) return;
  if (checkbox.checked) selectedCardIds.add(checkbox.dataset.selectCard);
  else selectedCardIds.delete(checkbox.dataset.selectCard);
  updateSelectionCount();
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
