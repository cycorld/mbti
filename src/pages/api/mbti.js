// pages/api/mbti.js
import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ message: "Method Not Allowed" });
    return;
  }

  const { inputValue } = req.body;

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  try {
    const prompt = `Personality: ${inputValue}
    Provide the MBTI type and related emoji based on my personality. Also, give me today's fortune based on the MBTI type.
    without any explanation, without no empty lines, only JSON format like {"mbti": "INPT", "emoji": "3 emoji", "fortune": "in Korean"}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 200,
      response_format: { type: "json_object" },
    });

    const originalText = completion.choices[0].message.content
      .trim()
      .replace(/\n/g, "");
    const mbti = JSON.parse(originalText);

    res.status(200).json({ ...mbti });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "MBTI 계산에 실패했습니다." });
  }
}
