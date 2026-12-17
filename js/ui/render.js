import { getAnswerChoices, getObjectDisplay, getQuestionText } from "../game/engine.js";
import { createAnimalSketch } from "../data/animals.js";

const element = (selector) => document.querySelector(selector);

export function renderLevel(level, onAnswer) {
  element("#round").textContent = level.number;
  element("#difficulty").textContent = level.difficulty;
  element("#question").textContent = getQuestionText(level);
  element("#objects").textContent = getObjectDisplay(level);
  element("#sketch").innerHTML = createAnimalSketch(level.animal);
  element("#sketch-title").textContent = "Sketsa " + level.animal.name + " untuk diwarnai:";
  element("#answers").replaceChildren();
  element("#coloring").hidden = true;
  element("#parent-panel").hidden = true;
  element("#next").hidden = true;
  element("#restart").hidden = true;
  element("#report-result").textContent = "";
  setFeedback("Pilih jawabanmu, ya!");
  document.querySelectorAll(".dot").forEach((dot) => dot.classList.remove("selected"));

  getAnswerChoices(level.answer).forEach((choice) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.textContent = choice;
    button.setAttribute("aria-label", "Jawab " + choice);
    button.addEventListener("click", () => onAnswer(choice));
    element("#answers").append(button);
  });
}

export function setFeedback(message, tone = "") {
  const feedback = element("#feedback");
  feedback.textContent = message;
  feedback.className = tone;
}

export function revealParentPanel(record, history, totalScore) {
  const previousAttempts = history.reduce((sum, item) => sum + item.attemptsToCorrect, 0);
  const previousErrors = history.reduce((sum, item) => sum + item.wrongAnswers.length, 0);
  element("#level-summary").textContent =
    "Level " + record.levelNumber + " · " + record.skill + " · " +
    record.attemptsToCorrect + " percobaan · " + record.points + " poin. " +
    "Riwayat level sejenis: " + history.length + " level, " +
    previousErrors + " jawaban keliru dari " + previousAttempts + " percobaan.";
  element("#parent-panel").hidden = false;
  element("#score").textContent = totalScore;
}

export function setColoringVisible(color) {
  document.querySelectorAll(".animal-fill").forEach((part) => {
    part.style.fill = color;
  });
}

export function setReportState(message, loading = false) {
  element("#report-result").textContent = message;
  element("#report-button").disabled = loading;
  element("#report-button").textContent = loading ? "Menyusun catatan…" : "Buat catatan AI";
}

export function finishGame(totalScore) {
  element("#question").textContent = "Kamu hebat! Semua 50 level selesai!";
  element("#objects").textContent = "🎉 🌈 🎉";
  element("#answers").replaceChildren();
  element("#coloring").hidden = true;
  element("#parent-panel").hidden = true;
  element("#next").hidden = true;
  element("#restart").hidden = false;
  setFeedback("Permainan selesai! Nilaimu " + totalScore + " dari 500 poin.", "success");
}
