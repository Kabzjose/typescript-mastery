const state = {
  moduleIndex: 0,
  lessonIndex: 0,
  quizModule: 0,
  quizLesson: 0,
  selectedAnswer: null,
  completed: new Set(JSON.parse(localStorage.getItem("tsMasteryCompleted") || "[]"))
};

const $ = (id) => document.getElementById(id);

document.addEventListener("DOMContentLoaded", () => {
  renderNavigation();
  updateHeroStats();
  updateProgress();
  $("sidebarToggle")?.addEventListener("click", () => $("sidebar").classList.toggle("open"));
});

function lessonKey(moduleIndex, lessonIndex) {
  return `${moduleIndex}:${lessonIndex}`;
}

function getTotalLessons() {
  return LESSONS.reduce((total, module) => total + module.lessons.length, 0);
}

function renderNavigation() {
  const nav = document.querySelector(".nav-modules");
  nav.innerHTML = LESSONS.map((module, moduleIndex) => {
    const moduleNum = String(moduleIndex + 1).padStart(2, "0");
    const title = module.moduleTitle.replace(/^Module \d+ —\s*/, "");
    const lessons = module.lessons.map((item, lessonIndex) => `
      <a class="nav-lesson" data-module="${moduleIndex}" data-lesson="${lessonIndex}" onclick="loadLesson(${moduleIndex},${lessonIndex})">${item.title}</a>
    `).join("");

    return `
      <div class="nav-module" data-module="${moduleIndex}">
        <div class="nav-module-title" onclick="toggleNavModule(${moduleIndex})">
          <span class="mod-num">${moduleNum}</span> ${title}
          <span class="mod-arrow">▾</span>
        </div>
        <div class="nav-lessons" id="nav-lessons-${moduleIndex}">
          ${lessons}
        </div>
      </div>
    `;
  }).join("");
}

function updateHeroStats() {
  const stats = document.querySelectorAll(".hero-stats .stat-num");
  if (stats[0]) stats[0].textContent = LESSONS.length;
  if (stats[1]) stats[1].textContent = getTotalLessons();
}

function toggleNavModule(moduleIndex) {
  const lessons = $(`nav-lessons-${moduleIndex}`);
  const title = document.querySelector(`.nav-module[data-module="${moduleIndex}"] .nav-module-title`);
  const arrow = title?.querySelector(".mod-arrow");

  lessons?.classList.toggle("open");
  arrow?.classList.toggle("open");
}

function openNavModule(moduleIndex) {
  const lessons = $(`nav-lessons-${moduleIndex}`);
  const title = document.querySelector(`.nav-module[data-module="${moduleIndex}"] .nav-module-title`);
  const arrow = title?.querySelector(".mod-arrow");

  lessons?.classList.add("open");
  title?.classList.add("active-mod");
  arrow?.classList.add("open");
}

function loadLesson(moduleIndex, lessonIndex) {
  const module = LESSONS[moduleIndex];
  const lesson = module?.lessons[lessonIndex];
  if (!lesson) {
    showToast("That lesson is not available yet.", "error");
    return;
  }

  state.moduleIndex = moduleIndex;
  state.lessonIndex = lessonIndex;
  $("heroSection").style.display = "none";
  $("lessonView").style.display = "flex";
  $("lessonBody").innerHTML = lesson.content;
  $("lessonBreadcrumb").innerHTML = `<strong>${module.moduleTitle}</strong> / ${lesson.title}`;

  updateActiveNav();
  updateLessonButtons();
  updateCompleteButton();
  openNavModule(moduleIndex);
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (window.matchMedia("(max-width: 900px)").matches) {
    $("sidebar").classList.remove("open");
  }
}

function showHero() {
  $("lessonView").style.display = "none";
  $("heroSection").style.display = "block";
  document.querySelectorAll(".nav-lesson.active").forEach((el) => el.classList.remove("active"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateActiveNav() {
  document.querySelectorAll(".nav-module-title").forEach((el) => el.classList.remove("active-mod"));
  document.querySelectorAll(".nav-lesson").forEach((el) => {
    const moduleIndex = Number(el.dataset.module);
    const lessonIndex = Number(el.dataset.lesson);
    el.classList.toggle("active", moduleIndex === state.moduleIndex && lessonIndex === state.lessonIndex);
    el.classList.toggle("completed", state.completed.has(lessonKey(moduleIndex, lessonIndex)));
  });
}

function getFlatLessonPosition(moduleIndex, lessonIndex) {
  let position = 0;
  for (let i = 0; i < moduleIndex; i += 1) position += LESSONS[i].lessons.length;
  return position + lessonIndex;
}

function getLessonByFlatPosition(position) {
  let cursor = position;
  for (let moduleIndex = 0; moduleIndex < LESSONS.length; moduleIndex += 1) {
    const moduleLength = LESSONS[moduleIndex].lessons.length;
    if (cursor < moduleLength) return { moduleIndex, lessonIndex: cursor };
    cursor -= moduleLength;
  }
  return null;
}

function navigateLesson(direction) {
  const current = getFlatLessonPosition(state.moduleIndex, state.lessonIndex);
  const next = getLessonByFlatPosition(current + direction);
  if (next) loadLesson(next.moduleIndex, next.lessonIndex);
}

function updateLessonButtons() {
  const current = getFlatLessonPosition(state.moduleIndex, state.lessonIndex);
  const total = getTotalLessons();
  $("btnPrev").disabled = current === 0;
  $("btnNext").disabled = current === total - 1;
}

function markComplete() {
  state.completed.add(lessonKey(state.moduleIndex, state.lessonIndex));
  localStorage.setItem("tsMasteryCompleted", JSON.stringify([...state.completed]));
  updateProgress();
  updateActiveNav();
  updateCompleteButton();
  showToast("Lesson marked complete.", "success");
}

function updateCompleteButton() {
  const isDone = state.completed.has(lessonKey(state.moduleIndex, state.lessonIndex));
  $("btnComplete").classList.toggle("done", isDone);
  $("btnComplete").textContent = isDone ? "✓ Completed" : "✓ Mark as Complete";
}

function updateProgress() {
  const total = getTotalLessons();
  const completed = [...state.completed].filter((key) => {
    const [moduleIndex, lessonIndex] = key.split(":").map(Number);
    return Boolean(LESSONS[moduleIndex]?.lessons[lessonIndex]);
  }).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  $("progressPercent").textContent = `${percent}%`;
  $("progressFill").style.width = `${percent}%`;
}

async function copyCode(button) {
  const pre = button.closest(".code-block")?.querySelector("pre");
  if (!pre) return;

  try {
    await navigator.clipboard.writeText(pre.textContent);
    button.textContent = "Copied";
    button.classList.add("copied");
    setTimeout(() => {
      button.textContent = "Copy";
      button.classList.remove("copied");
    }, 1200);
  } catch {
    showToast("Could not copy code.", "error");
  }
}

function openQuiz(moduleIndex, lessonIndex) {
  const quiz = LESSONS[moduleIndex]?.lessons[lessonIndex]?.quiz;
  if (!quiz) {
    showToast("No quiz found for this lesson.", "error");
    return;
  }

  state.quizModule = moduleIndex;
  state.quizLesson = lessonIndex;
  state.selectedAnswer = null;
  $("quizTitle").textContent = `${LESSONS[moduleIndex].lessons[lessonIndex].title} Check`;
  $("quizBody").innerHTML = `
    <div class="quiz-question">${formatInlineCode(quiz.question)}</div>
    <div class="quiz-options">
      ${quiz.options.map((option, index) => `
        <div class="quiz-option" data-answer="${index}" onclick="selectQuizAnswer(${index})">
          <span class="quiz-option-letter">${String.fromCharCode(65 + index)}</span>
          <span>${formatInlineCode(option)}</span>
        </div>
      `).join("")}
    </div>
  `;
  $("btnSubmitQuiz").disabled = false;
  $("quizModal").style.display = "flex";
}

function selectQuizAnswer(index) {
  state.selectedAnswer = index;
  document.querySelectorAll(".quiz-option").forEach((option) => {
    option.classList.toggle("selected", Number(option.dataset.answer) === index);
  });
}

function submitQuiz() {
  const quiz = LESSONS[state.quizModule]?.lessons[state.quizLesson]?.quiz;
  if (!quiz || state.selectedAnswer === null) {
    showToast("Choose an answer first.", "error");
    return;
  }

  document.querySelectorAll(".quiz-option").forEach((option) => {
    const index = Number(option.dataset.answer);
    option.classList.toggle("correct", index === quiz.answer);
    option.classList.toggle("wrong", index === state.selectedAnswer && index !== quiz.answer);
  });

  const isCorrect = state.selectedAnswer === quiz.answer;
  const feedback = document.createElement("div");
  feedback.className = `quiz-feedback ${isCorrect ? "correct" : "wrong"}`;
  feedback.innerHTML = `<strong>${isCorrect ? "Correct." : "Not quite."}</strong> ${formatInlineCode(quiz.explanation)}`;
  $("quizBody").appendChild(feedback);
  $("btnSubmitQuiz").disabled = true;

  if (isCorrect) markComplete();
}

function closeQuiz() {
  $("quizModal").style.display = "none";
}

function formatInlineCode(text) {
  return escapeForUi(text).replace(/`([^`]+)`/g, "<code>$1</code>");
}

function escapeForUi(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function showToast(message, type = "success") {
  const toast = $("toast");
  toast.textContent = message;
  toast.className = `toast ${type} show`;
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => {
    toast.className = "toast";
  }, 1800);
}
