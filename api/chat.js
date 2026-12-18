export default async function handler(request, response) {
  if (request.method !== "POST") {
    return response.status(405).json({
      error: "Metode request harus POST.",
    });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL;

  if (!apiKey || !model) {
    return response.status(503).json({
      error: "API Key atau model OpenRouter belum dikonfigurasi.",
    });
  }

  const { category, item } = request.body || {};

  const allowedItems = {
    buah: ["Apel", "Pisang", "Jeruk", "Stroberi"],
    sayur: ["Wortel", "Tomat", "Jagung", "Brokoli"],
  };

  if (
    !allowedItems[category] ||
    !allowedItems[category].includes(item)
  ) {
    return response.status(400).json({
      error: "Pilihan buah atau sayur tidak valid.",
    });
  }

  try {
    const upstream = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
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
                "Buat soal penjumlahan sederhana untuk anak usia 4-5 tahun. " +
                "Gunakan hanya buah dan sayur. Hasil penjumlahan maksimal 5. " +
                "Berikan instruksi mewarnai yang sederhana. " +
                "Balas hanya dalam format JSON dengan properti: " +
                "number1, number2, answer, question, coloring_instruction, encouragement. " +
                "number1 dan number2 harus bilangan bulat positif. " +
                "answer harus sama dengan hasil penjumlahan. " +
                "question, coloring_instruction, dan encouragement menggunakan bahasa Indonesia."
            },
            {
              role: "user",
              content: `Buat soal berhitung menggunakan ${item} dari kategori ${category}.`,
            },
          ],
          response_format: {
            type: "json_object",
          },
          max_tokens: 250,
        }),
      }
    );

    if (!upstream.ok) {
      console.error("OpenRouter:", await upstream.text());
      return response.status(502).json({
        error: "OpenRouter gagal memproses soal.",
      });
    }

    const result = await upstream.json();
    const content = result.choices?.[0]?.message?.content;

    if (!content) {
      return response.status(502).json({
        error: "AI tidak memberikan jawaban.",
      });
    }

    const data = JSON.parse(content);

    if (
      !Number.isInteger(data.number1) ||
      !Number.isInteger(data.number2) ||
      data.number1 < 1 ||
      data.number2 < 1 ||
      data.number1 + data.number2 > 5 ||
      data.answer !== data.number1 + data.number2 ||
      typeof data.question !== "string" ||
      typeof data.coloring_instruction !== "string" ||
      typeof data.encouragement !== "string"
    ) {
      return response.status(502).json({
        error: "Format soal dari AI tidak sesuai.",
      });
    }

    return response.status(200).json(data);

  } catch (error) {
    console.error("Kesalahan API:", error);

    return response.status(502).json({
      error: "Tidak dapat menghubungi layanan AI.",
    });
  }
}