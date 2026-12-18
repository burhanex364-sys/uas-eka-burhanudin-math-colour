 return response.status(405).json({
      error: "Gunakan metode POST.",
    });
  

  // 2. Ambil konfigurasi OpenRouter
  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL;

  if (!apiKey || !model) {
    console.error("Konfigurasi OpenRouter belum lengkap.");

    return response.status(503).json({
      error: "Konfigurasi OpenRouter belum lengkap.",
    });
  }

  // 3. Validasi data observasi
  const observation = request.body?.observation;

  if (
    !observation ||
    !Number.isInteger(observation.levelNumber) ||
    observation.levelNumber < 1 ||
    observation.levelNumber > 50 ||
    typeof observation.skill !== "string" ||
    !Array.isArray(observation.attempts) ||
    observation.attempts.length < 1 ||
    observation.attempts.length > 12 ||
    !observation.attempts.every(
      (answer) =>
        Number.isInteger(answer) &&
        answer >= 1 &&
        answer <= 12
    )
  ) {
    return response.status(400).json({
      error: "Data hasil level tidak valid.",
    });
  }

  // 4. Amankan data yang dikirim ke AI
  const safeObservation = {
    levelNumber: observation.levelNumber,
    skill: observation.skill.slice(0, 80),
    difficulty: String(
      observation.difficulty || ""
    ).slice(0, 80),

    attempts: observation.attempts,

    wrongAnswers: Array.isArray(observation.wrongAnswers)
      ? observation.wrongAnswers.slice(0, 11)
      : [],

    points: Number.isInteger(observation.points)
      ? observation.points
      : 0,

    previousSameSkillResults: Array.isArray(
      observation.previousSameSkillResults
    )
      ? observation.previousSameSkillResults.slice(-10)
      : [],
  };

  // 5. Hubungkan aplikasi dengan OpenRouter
  try {
    const upstream = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",

          ...(process.env.APP_URL
            ? {
                "HTTP-Referer": process.env.APP_URL,
              }
            : {}),

          "X-Title": "Math & Color",
        },

        body: JSON.stringify({
          model: model,

          messages: [
            {
              role: "system",

              content:
                "Kamu menyusun catatan belajar singkat untuk orang tua anak usia 3–5 tahun. " +
                "Gunakan hanya data observasi yang diberikan. Jangan mendiagnosis, memberi label, " +
                "atau menyimpulkan kemampuan menetap dari satu kesalahan. Jelaskan apa yang terjadi " +
                "di level ini, sebutkan bila bukti masih terbatas, lalu beri satu saran latihan yang " +
                "hangat dan sederhana. Maksimal 3 kalimat, bahasa Indonesia. Jangan meminta atau " +
                "menyebut data pribadi anak.",
            },

            {
              role: "user",
              content: JSON.stringify(safeObservation),
            },
          ],

          max_tokens: 180,
        }),
      }
    );

    // 6. Tangani error dari OpenRouter
    if (!upstream.ok) {
      const errorDetail = await upstream.text();

      console.error("OpenRouter Error:", {
        status: upstream.status,
        detail: errorDetail,
      });

      return response.status(502).json({
        error: "OpenRouter gagal memproses permintaan.",
      });
    }

    // 7. Baca hasil jawaban AI
    const data = await upstream.json();

    const reply = data.choices?.[0]?.message?.content;

    if (typeof reply !== "string" || !reply.trim()) {
      console.error("Respons AI kosong atau tidak valid.");

      return response.status(502).json({
        error: "AI tidak mengembalikan catatan.",
      });
    }

    // 8. Kirim hasil ke aplikasi Math & Color
    return response.status(200).json({
      reply: reply.trim(),
    });

  } catch (error) {
    // 9. Tangani kegagalan komunikasi
    console.error("Kesalahan komunikasi OpenRouter:", error);

    return response.status(502).json({
      error: "Tidak dapat menghubungi OpenRouter saat ini.",
    });
  }
