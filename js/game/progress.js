const completedLevels = new Map();
const POINTS_PER_LEVEL = 10;

export function recordCompletedLevel(level, attempts) {
  const record = {
    levelNumber: level.number,
    skill: level.skill,
    difficulty: level.difficulty,
    attempts: [...attempts],
    wrongAnswers: attempts.slice(0, -1),
    attemptsToCorrect: attempts.length,
    points: POINTS_PER_LEVEL,
    completed: true,
  };
  completedLevels.set(level.number, record);
  return record;
}

export function getTotalScore() {
  return [...completedLevels.values()].reduce((sum, record) => sum + record.points, 0);
}

export function getSkillHistory(skill) {
  return [...completedLevels.values()]
    .filter((record) => record.skill === skill)
    .map(({ levelNumber, attemptsToCorrect, wrongAnswers }) => ({
      levelNumber,
      attemptsToCorrect,
      wrongAnswers,
    }));
}

export function resetProgress() {
  completedLevels.clear();
}
