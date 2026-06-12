import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const REQUIRED_FIELDS = ["mood", "weather", "summary", "comfort", "palette", "animation"];

const systemPrompt = `
你是“AI情绪天气站”的情绪天气设计师。请把用户输入的中文心情转成一张动态天气卡片的数据。

只返回严格 JSON，不要 Markdown，不要解释，不要代码块。字段必须固定：
{
  "mood": "用户情绪的短标签，2到6个中文字符",
  "weather": "sunny | calm | night | anxious | rainy | storm | foggy | snow | rainbow | dust | meteor | aurora 之一",
  "summary": "一句适合展示在卡片上的中文描述，18字以内",
  "comfort": "一句温和但不说教的安慰或回应，28字以内",
  "palette": ["#十六进制颜色1", "#十六进制颜色2", "#十六进制颜色3"],
  "animation": {
    "speed": "slow | medium | fast",
    "intensity": 1到5的整数
  }
}

选择 weather 时优先考虑画面物件差异，不要只根据颜色区分。睡眠、夜晚、休息相关输入不能选 sunny 或 calm。

天气选择规则：
- 开心、高兴、顺利、明亮：sunny
- 平静、放松、稳定、安心：calm
- 睡觉、困、晚安、想休息、熬夜后疲倦：night，必须给月亮和夜色，不要给太阳
- 紧张、焦虑、压力、担心、不安：anxious
- 难过、伤心、委屈、想哭、失落：rainy
- 生气、愤怒、烦躁、崩溃：storm
- 迷茫、纠结、不确定、困惑：foggy
- 疲惫、麻木、心冷、没力气：snow
- 释然、治愈、雨过天晴、恢复：rainbow
- 混乱、吵闹、喘不过气、事情很多：dust
- 期待、希望、愿望、梦想：meteor
- 惊喜、奇妙、被打动、不可思议：aurora
`.trim();

function extractJson(text) {
  if (!text || typeof text !== "string") {
    throw new Error("Empty model response");
  }

  const cleaned = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) {
      throw new Error("Model response did not contain JSON");
    }
    return JSON.parse(match[0]);
  }
}

function assertWeatherPayload(payload) {
  for (const field of REQUIRED_FIELDS) {
    if (!(field in payload)) {
      throw new Error(`Missing field: ${field}`);
    }
  }

  if (!Array.isArray(payload.palette) || payload.palette.length < 3) {
    throw new Error("Palette must contain at least three colors");
  }

  if (!payload.animation || typeof payload.animation !== "object") {
    throw new Error("Animation must be an object");
  }
}

function resolveChatCompletionsUrl(baseUrl) {
  const normalized = baseUrl.trim().replace(/\/+$/, "");

  if (normalized.endsWith("/chat/completions")) {
    return normalized;
  }

  if (normalized.endsWith("/v1")) {
    return `${normalized}/chat/completions`;
  }

  return `${normalized}/v1/chat/completions`;
}

export function registerMoodWeatherRoute(app) {
  app.post("/api/mood-weather", async (request, response) => {
    const text = String(request.body?.text ?? "").trim();

    if (!text) {
      response.status(400).json({ error: "请输入一段心情描述。" });
      return;
    }

    const apiKey = process.env.YUNWU_API_KEY;
    const baseUrl = process.env.YUNWU_BASE_URL;
    const model = process.env.YUNWU_MODEL;

    if (!apiKey || !baseUrl || !model) {
      response.status(503).json({
        error: "Yunwu environment variables are not configured."
      });
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    try {
      const apiResponse = await fetch(resolveChatCompletionsUrl(baseUrl), {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          temperature: 0.7,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: text }
          ]
        })
      });

      if (!apiResponse.ok) {
        const detail = await apiResponse.text();
        throw new Error(`Yunwu request failed: ${apiResponse.status} ${detail}`);
      }

      const data = await apiResponse.json();
      const content = data?.choices?.[0]?.message?.content;
      const payload = extractJson(content);
      assertWeatherPayload(payload);

      response.json({ ...payload, source: "ai" });
    } catch (error) {
      response.status(502).json({
        error: error instanceof Error ? error.message : "Unknown Yunwu API error"
      });
    } finally {
      clearTimeout(timeout);
    }
  });
}
