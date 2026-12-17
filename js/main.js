import { levels, maximumScore } from "./data/levels.js";
import { getAnswer } from "./game/engine.js";
import { getSkillHistory, getTotalScore, recordCompletedLevel, resetProgress } from "./game/progress.js";
import { requestParentReport } from "./ai/parent-report.js";
import { finishGame, renderLevel, revealParentPanel, setColoringVisible, setFeedback, setReportState } from "./ui/render.js";

let currentIndex = 0;
let attempts = [];
let completedRecord = null;
let skillHistory = [];
let colorChosen = false;

function loadCurrentLevel() {
  attempts = [];
  completedRecord = null;
  skillHistory = [];
  colorChosen = false;
  const level = levels[currentIndex];
  renderLevel({ ...level, answer: getAnswer(level) }, handleAnswer);
  document.querySelector("#score").textContent = getTotalScore();
}

function handleAnswer(choice) {
  if (completedRecord) return;
  attempts.push(choice);
  const level = levels[currentIndex];

  if (choice !== getAnswer(level)) {
    setFeedback("Coba hitung lagi, ya. Kamu pasti bisa!", "wrong");
    return;
  }

  skillHistory = getSkillHistory(level.skill);
  completedRecord = recordCompletedLevel(level, attempts);
  setFeedback("Hebat! Jawabanmu benar. Sekarang warnai hewannya.", "success");
  document.querySelector("#coloring").hidden = false;
  revealParentPanel(completedRecord, skillHistory, getTotalScore());
}

document.querySelectorAll(".dot").forEach((button) => {
  button.addEventListener("click", () => {
    if (!completedRecord) return;
    document.querySelectorAll(".dot").forEach((dot) => dot.classList.remove("selected"));
    button.classList.add("selected");
    setColoringVisible(getComputedStyle(button).backgroundColor);
    colorChosen = true;
    setFeedback("Warna pilihanmu bagus! 🎨", "success");
    document.querySelector("#next").hidden = false;
  });
});

document.querySelector("#report-button").addEventListener("click", async () => {
  if (!completedRecord) return;
  const level = levels[currentIndex];
  setReportState("AI sedang menyusun catatan berdasarkan hasil level ini…", true);

  try {
    const report = await requestParentReport({
      levelNumber: level.number,
      skill: level.skill,
      difficulty: level.difficulty,
      attempts: completedRecord.attempts,
      wrongAnswers: completedRecord.wrongAnswers,
      points: completedRecord.points,
      previousSameSkillResults: skillHistory,
    });
    setReportState(report);
  } catch (error) {
    setReportState(error.message || "Catatan AI belum bisa dibuat.");
  }
});

document.querySelector("#next").addEventListener("click", () => {
  if (!colorChosen) return;
  if (currentIndex === levels.length - 1) {
    finishGame(getTotalScore());
    return;
  }
  currentIndex += 1;
  loadCurrentLevel();
});

document.querySelector("#restart").addEventListener("click", () => {
  resetProgress();
  currentIndex = 0;
  loadCurrentLevel();
});

document.querySelector("#start").addEventListener("click", () => {
  document.querySelector("#game").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#score").parentElement.title = "Nilai maksimal " + maximumScore + " poin";
loadCurrentLevel();
