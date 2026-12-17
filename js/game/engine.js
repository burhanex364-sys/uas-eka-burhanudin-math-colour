export function getAnswer(level) {
  if (level.type === "add") return level.a + level.b;
  if (level.type === "subtract") return level.a - level.b;
  return level.a;
}

export function getQuestionText(level) {
  if (level.type === "add") {
    return "Ada " + level.a + " benda. Datang lagi " + level.b + ". Jadi berapa?";
  }
  if (level.type === "subtract") {
    return "Ada " + level.a + " benda. " + level.b + " pergi. Berapa sisanya?";
  }
  return "Ada berapa " + level.itemName + "?";
}

export function getObjectDisplay(level) {
  const emoji = level.emoji || "🟡";
  const firstGroup = Array(level.a).fill(emoji).join(" ");
  if (level.type === "add") {
    return firstGroup + "  +  " + Array(level.b).fill(emoji).join(" ");
  }
  if (level.type === "subtract") {
    return firstGroup + "  −  " + Array(level.b).fill(emoji).join(" ");
  }
  return firstGroup;
}

export function getAnswerChoices(answer) {
  return [...new Set([answer, answer - 1, answer + 1, answer - 2, answer + 2])]
    .filter((choice) => choice >= 1 && choice <= 12)
    .slice(0, 3);
}
