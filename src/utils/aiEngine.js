/**
 * AI Processing Engine for Speech-to-Text Transcription & Scorecard Evaluation
 * Simulates Whisper/Deepgram STT & LLM Evaluation (GPT-4o / Claude 3.5)
 */

export const analyzeCallWithAI = async ({
  leadName,
  sellerName,
  language = "uz",
  simulatedTranscript = null,
  audioDurationSeconds = 180
}) => {
  // Simulate network delay for AI queue processing (BullMQ / Whisper pipeline)
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Default transcript generator if recorded live
  const defaultUzTranscript = [
    { speaker: "Agent", timestamp: "00:03", text: `Assalomu alaykum! Smart Sales AI platformasidan ${sellerName} bo'laman.` },
    { speaker: "Customer", timestamp: "00:08", text: "Vaalaykum assalom. Men CRM tizimi haqida ma'lumot olmoqchi edim." },
    { speaker: "Agent", timestamp: "00:16", text: "Juda soz! Hozirgi kunda masofaviy sotuvchilaringiz qo'ng'iroqlarini nazorat qilishda va sifatni baholashda asosiy qiyinchilik nimada?" },
    { speaker: "Customer", timestamp: "00:27", text: "Sotuvchilar soni ko'p, lekin har bir audioni eshitib chiqishga vaqtimiz yetmaydi." },
    { speaker: "Agent", timestamp: "00:38", text: "Aynan shuning uchun bizning AI tizimimiz har bir qo'ng'iroqni avtomatik matnga o'girib, 5 mezon bo'yicha baholab beradi." },
    { speaker: "Customer", timestamp: "00:50", text: "Tushunarli, narxlari va integratsiya shartlari qanday?" },
    { speaker: "Agent", timestamp: "00:58", text: "Sizga mos tarif variantini va 14 kunlik bepul sinov davrini rasmiylashtirib beraman. Bugun demoga tayyormisiz?" },
    { speaker: "Customer", timestamp: "01:10", text: "Ha, soat 15:00 da demo ko'rsatsangiz ma'qul bo'lardi." }
  ];

  const transcript = simulatedTranscript || defaultUzTranscript;

  // Calculate scores based on speech patterns & keywords
  const fullText = transcript.map(t => t.text).join(" ").toLowerCase();
  
  let greetingScriptScore = 80;
  if (fullText.includes("assalomu alaykum") || fullText.includes("zdravstvuyte") || fullText.includes("hello")) greetingScriptScore += 15;
  if (fullText.includes("bo'laman") || fullText.includes("mening ismim")) greetingScriptScore += 5;

  let painPointsScore = 75;
  if (fullText.includes("qiyinchilik") || fullText.includes("muammo") || fullText.includes("vaqt") || fullText.includes("nazorat")) painPointsScore += 20;

  let objectionHandlingScore = 70;
  if (fullText.includes("narx") || fullText.includes("qimmat") || fullText.includes("tarif") || fullText.includes("sinov")) objectionHandlingScore += 20;

  let emotionToneScore = 88; // Calm & steady pace
  let closingAttemptScore = 80;
  if (fullText.includes("demo") || fullText.includes("rasmiylashtir") || fullText.includes("kelishik") || fullText.includes("shartnoma")) closingAttemptScore += 15;

  // Clamp scores
  greetingScriptScore = Math.min(100, greetingScriptScore);
  painPointsScore = Math.min(100, painPointsScore);
  objectionHandlingScore = Math.min(100, objectionHandlingScore);
  closingAttemptScore = Math.min(100, closingAttemptScore);

  const weightedAverage = (
    greetingScriptScore * 0.2 +
    painPointsScore * 0.25 +
    objectionHandlingScore * 0.25 +
    emotionToneScore * 0.15 +
    closingAttemptScore * 0.15
  );

  const overallScore = Number((weightedAverage / 10).toFixed(1));
  const flagged = overallScore < 5.0;

  let summary = "";
  let recommendations = [];

  if (language === "uz") {
    summary = `AI Tahlili: Sotuvchi (${sellerName}) mijoz (${leadName}) bilan muloqotda skriptga amal qildi. Salomlashish yaxshi, mijoz ehtiyoji aniqlandi va yechim taklif etildi.`;
    recommendations = [
      "Mijoz e'tirozi bildirilganda narx chegirmasi berishdan avval qiymatni yanada chuqurroq tushuntiring.",
      "Demoga yozishda taqvim havolasini SMS/Telegram orqali yuboring."
    ];
  } else if (language === "ru") {
    summary = `ИИ Анализ: Менеджер (${sellerName}) успешно выявил потребности клиента (${leadName}), представил продукт и назначил следующий шаг.`;
    recommendations = [
      "Уточнять бюджет компании на раннем этапе разговора.",
      "Зафиксировать дату повторного звонка в CRM."
    ];
  } else {
    summary = `AI Analysis: The sales rep (${sellerName}) professionally identified customer pain points and delivered a strong value proposition for ${leadName}.`;
    recommendations = [
      "Ensure follow-up email is sent within 1 hour.",
      "Offer trial access link."
    ];
  }

  return {
    id: `call_${Date.now()}`,
    leadName,
    sellerName,
    date: new Date().toISOString().replace("T", " ").substring(0, 16),
    durationSeconds: audioDurationSeconds,
    language,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    flagged,
    transcript,
    aiEvaluation: {
      overallScore,
      greetingScriptScore,
      painPointsScore,
      objectionHandlingScore,
      emotionToneScore,
      closingAttemptScore,
      summary,
      recommendations
    }
  };
};
