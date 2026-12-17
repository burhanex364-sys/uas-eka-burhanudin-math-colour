import { animalCatalog } from "./animals.js";

const countingThings = [
  { name: "apel", emoji: "🍎" }, { name: "bintang", emoji: "⭐" },
  { name: "ikan", emoji: "🐟" }, { name: "bunga", emoji: "🌼" },
  { name: "jeruk", emoji: "🍊" }, { name: "pisang", emoji: "🍌" },
  { name: "bola", emoji: "⚽" }, { name: "mobil", emoji: "🚗" },
  { name: "bebek", emoji: "🦆" }, { name: "daun", emoji: "🍃" },
];
const additionPairs = [[1,1],[1,2],[2,2],[2,3],[3,3],[3,4],[4,4],[4,5],[5,4],[5,5]];
const subtractionPairs = [[3,1],[4,1],[4,2],[5,2],[6,3],[7,3],[8,4],[9,4],[10,5],[10,6]];
const mixedPairs = [["add",2,3],["subtract",6,2],["add",4,3],["subtract",8,3],["add",5,4],["subtract",9,4],["add",5,5],["subtract",10,5],["add",4,5],["subtract",10,6]];

function makeLevel(number) {
  let level;
  if (number <= 10) {
    const count = ((number - 1) % 5) + 1;
    const item = countingThings[(number - 1) % countingThings.length];
    level = { type: "count", a: count, emoji: item.emoji, itemName: item.name, skill: "menghitung benda 1–5", difficulty: "Pemula · hitung 1–5" };
  } else if (number <= 20) {
    const count = number - 10;
    const item = countingThings[(number - 11) % countingThings.length];
    level = { type: "count", a: count, emoji: item.emoji, itemName: item.name, skill: "menghitung benda 1–10", difficulty: "Mudah · hitung 1–10" };
  } else if (number <= 30) {
    const [a, b] = additionPairs[number - 21];
    level = { type: "add", a, b, skill: "penjumlahan", difficulty: "Menengah · penjumlahan" };
  } else if (number <= 40) {
    const [a, b] = subtractionPairs[number - 31];
    level = { type: "subtract", a, b, skill: "pengurangan", difficulty: "Menantang · pengurangan" };
  } else {
    const [type, a, b] = mixedPairs[number - 41];
    level = { type, a, b, skill: "operasi campuran", difficulty: "Tantangan · campuran" };
  }
  return { ...level, number, animal: animalCatalog[number - 1] };
}

export const levels = Array.from({ length: 50 }, (_, index) => makeLevel(index + 1));
export const maximumScore = levels.length * 10;
