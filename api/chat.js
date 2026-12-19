const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

const ALLOWED_ITEMS = {
  buah: ["Apel", "Pisang", "Jeruk", "Stroberi"],
  sayur: ["Wortel", "Tomat", "Jagung", "Brokoli"],
};

// Membuat instruksi untuk AI
function buildMathPrompt(category, item) {
  return [
    "Buat satu soal penjumlahan sederhana untuk anak usia 4-5 tahun.",
    `Objek pembelajaran: ${item}.`,
    `Kategori: ${category}.`,
    "Gunakan angka positif dan hasil penjumlahan maksimal 5.",
    "Buat pertanyaan singkat dan mudah dipahami anak.",
    "Berikan instruksi mewarnai yang sederhana sesuai objek.",
    "Gunakan bahasa Indonesia.",
    "Balas hanya dengan JSON valid tanpa Markdown.",
    "Gunakan struktur JSON berikut:",
    JSON.stringify({
      number1: 1,
      number2: 2,
      answer: 3,
      question: "Ada 1 apel dan 2 apel. Berapa semuanya?",
      coloring_instruction: "Warnai apel dengan warna merah.",
      encouragement: "Hebat! Ayo terus belajar!",
    }),
  ].join("\n");
}

// Mengambil JSON dari respons AI
function extractJsonFromText(content) {
  if (Array.isArray(content)) {
    content = content
      .map((part) => {
        if (typeof part === "string") return part;
        return part?.text || "";
      })
      .join("");
  }

  if (typeof content !== "string" || !content.trim()) {
    throw new Error("Respons AI kosong atau tidak tersedia.");
  }

  const cleaned = content
    .replace(/```(?:json)?/gi, "")
    .replace(/```/g, "")
    .trim();

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");

  if (start === -1 || end === -1 || end < start) {
    throw new Error("Respons AI tidak mengandung JSON.");
  }

  try {
    return JSON.parse(cleaned.slice(start, end + 1));
  } catch {
    throw new Error("Format JSON dari AI tidak valid.");
  }
}

// Memvalidasi hasil soal dari AI
function validateMathQuestion(data) {
  const {
    number1,
    number2,
    answer,
    question,
    coloring_instruction,
    encouragement,
  } = data || {};

  if (
    !Number.isInteger(number1) ||
    !Number.isInteger(number2) ||
    number1 < 1 ||
    number2 < 1 ||
    number1 + number2 > 5 ||
    answer !== number1 + number2
  ) {
    throw new Error("Hasil penjumlahan AI tidak valid.");
  }

  if (
    typeof question !== "string" ||
    !question.trim() ||
    typeof coloring_instruction !== "string" ||
    !coloring_instruction.trim() ||
    typeof encouragement !== "string" ||
    !encouragement.trim()
  ) {
    throw new Error("Data soal AI tidak lengkap.");
  }

  return {
    number1,
    number2,
    answer,
    question,
    coloring_instruction,
    encouragement,
  };
}

// API Handler
export default async function handler(request, response) {
  if (request.method !== "POST") {
    return response.status(405).json({
      error: "Metode request harus POST.",
    });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL || "openrouter/free";

  if (!apiKey) {
    return response.status(503).json({
      error: "OPENROUTER_API_KEY belum dikonfigurasi.",
    });
  }

  const { category, item } = request.body || {};

  if (!ALLOWED_ITEMS[category] || !ALLOWED_ITEMS[category].includes(item)) {
    return response.status(400).json({
      error: "Pilihan buah atau sayur tidak valid.",
    });
  }

  try {
    const upstream = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "X-Title": "Math & Color",
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "Kamu adalah asisten pembelajaran anak usia 4-5 tahun. " +
              "Buat soal penjumlahan sederhana dengan hasil maksimal 5. " +
              "Jawab menggunakan JSON valid tanpa Markdown.",
          },
          {
            role: "user",
            content: buildMathPrompt(category, item),
          },
        ],
        max_tokens: 1200,
      }),
    });

    const rawResponse = await upstream.text();

    let result;

    try {
      result = JSON.parse(rawResponse);
    } catch {
      console.error("Respons OpenRouter bukan JSON valid.");

      return response.status(502).json({
        error: "Respons dari layanan AI tidak dapat dibaca.",
      });
    }

    if (!upstream.ok) {
      console.error("OpenRouter error:", {
        status: upstream.status,
        message: result.error?.message,
        model,
      });

      return response.status(502).json({
        error:
          result.error?.message || "Layanan AI gagal memproses permintaan.",
      });
    }

    const choice = result.choices?.[0];
    const message = choice?.message;

    console.log("OpenRouter response:", {
      model: result.model,
      finish_reason: choice?.finish_reason,
      has_content: Boolean(message?.content),
    });

    if (!message?.content) {
      console.error("AI response kosong:", {
        model: result.model,
        finish_reason: choice?.finish_reason,
        has_content: Boolean(message?.content),
      });

      throw new Error(
        choice?.finish_reason === "length"
          ? "Jawaban AI terpotong karena batas token. Silakan coba kembali."
          : "AI tidak memberikan jawaban. Silakan coba kembali.",
      );
    }

    const parsedData = extractJsonFromText(message.content);
    const validatedData = validateMathQuestion(parsedData);

    return response.status(200).json(validatedData);
  } catch (error) {
    console.error("Kesalahan API:", error.message);

    return response.status(502).json({
      error: error.message || "Tidak dapat menghubungi layanan AI.",
    });
  }
}
