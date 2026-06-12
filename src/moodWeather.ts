import type { MoodWeather, WeatherKind } from "./types";

const WEATHER_LABELS: Record<WeatherKind, string> = {
  sunny: "晴天",
  calm: "微风",
  night: "月夜",
  anxious: "阴云",
  rainy: "小雨",
  storm: "雷暴",
  foggy: "雾天",
  snow: "雪天",
  rainbow: "彩虹",
  dust: "沙尘",
  meteor: "流星",
  aurora: "极光"
};

export const exampleInputs = [
  "我今天很开心，感觉一切都很顺利",
  "我要睡觉，想安静一点",
  "有点焦虑，不知道考试结果怎么样",
  "很累，也有点难过",
  "平静但有点迷茫",
  "刚刚遇到麻烦，心里有点火大",
  "突然收到好消息，像看到彩虹一样"
];

export const presets: MoodWeather[] = [
  {
    mood: "开心",
    weather: "sunny",
    summary: "心里像晒过太阳",
    comfort: "把这份明亮留给今天的下一步。",
    palette: ["#ffcf5a", "#ff8f70", "#fff4c9"],
    animation: { speed: "medium", intensity: 4 },
    source: "preset"
  },
  {
    mood: "焦虑",
    weather: "anxious",
    summary: "云层跑得有点急",
    comfort: "先抓住一件能完成的小事就好。",
    palette: ["#5f6f89", "#c1c7d6", "#f0c36a"],
    animation: { speed: "fast", intensity: 4 },
    source: "preset"
  },
  {
    mood: "困倦",
    weather: "night",
    summary: "月光把声音放轻",
    comfort: "今晚先休息，明天再继续。",
    palette: ["#18223d", "#596b9a", "#f1d99a"],
    animation: { speed: "slow", intensity: 2 },
    source: "preset"
  },
  {
    mood: "迷茫",
    weather: "foggy",
    summary: "远处还没完全显形",
    comfort: "看不清时，慢一点也算前进。",
    palette: ["#d9ded6", "#9bb0a8", "#f3d9b1"],
    animation: { speed: "slow", intensity: 3 },
    source: "preset"
  }
];

const fallbackMap: Array<{
  weather: WeatherKind;
  mood: string;
  keywords: string[];
  summary: string;
  comfort: string;
  palette: [string, string, string];
  speed: "slow" | "medium" | "fast";
  intensity: number;
}> = [
  {
    weather: "night",
    mood: "困倦",
    keywords: ["睡觉", "困", "困了", "晚安", "休息", "熬夜", "想睡", "睡眠", "疲倦"],
    summary: "月光把声音放轻",
    comfort: "今晚先休息，明天再继续。",
    palette: ["#18223d", "#596b9a", "#f1d99a"],
    speed: "slow",
    intensity: 2
  },
  {
    weather: "storm",
    mood: "生气",
    keywords: ["生气", "烦", "火大", "崩溃", "愤怒", "暴躁"],
    summary: "雷声在心口翻滚",
    comfort: "先把火候降下来，再决定怎么回应。",
    palette: ["#3d2639", "#d64545", "#ffb84d"],
    speed: "fast",
    intensity: 5
  },
  {
    weather: "rainy",
    mood: "难过",
    keywords: ["难过", "伤心", "失落", "委屈", "想哭", "低落"],
    summary: "一场安静的小雨",
    comfort: "今天可以不用强撑，先照顾自己。",
    palette: ["#57708d", "#9ec7d8", "#d8e4ed"],
    speed: "medium",
    intensity: 4
  },
  {
    weather: "snow",
    mood: "疲惫",
    keywords: ["累", "疲惫", "麻木", "冷", "空", "没力气", "心累"],
    summary: "雪慢慢落下来",
    comfort: "让节奏降下来，身体会知道答案。",
    palette: ["#dfeaf2", "#8fb2c9", "#526b80"],
    speed: "slow",
    intensity: 3
  },
  {
    weather: "anxious",
    mood: "焦虑",
    keywords: ["焦虑", "紧张", "压力", "担心", "害怕", "不安"],
    summary: "云层被风推着走",
    comfort: "把事情拆小一点，眼前这步就够了。",
    palette: ["#65738a", "#d7d4c5", "#f0b35b"],
    speed: "fast",
    intensity: 4
  },
  {
    weather: "dust",
    mood: "烦乱",
    keywords: ["烦乱", "混乱", "乱糟糟", "烦躁", "吵", "喘不过气"],
    summary: "风卷起细碎沙尘",
    comfort: "先离开噪声一点点，重新找回呼吸。",
    palette: ["#c89b5f", "#e7c98d", "#665541"],
    speed: "fast",
    intensity: 4
  },
  {
    weather: "foggy",
    mood: "迷茫",
    keywords: ["迷茫", "纠结", "不知道", "犹豫", "不确定", "困惑"],
    summary: "雾气遮住了远方",
    comfort: "答案可以晚点出现，方向先从脚下找。",
    palette: ["#cbd5cf", "#93aaa5", "#f2d6a8"],
    speed: "slow",
    intensity: 3
  },
  {
    weather: "meteor",
    mood: "期待",
    keywords: ["期待", "愿望", "希望", "憧憬", "想要", "梦想"],
    summary: "流星划过夜空",
    comfort: "愿望已经发光，接下来让脚步跟上。",
    palette: ["#172348", "#425ea3", "#f7d36d"],
    speed: "medium",
    intensity: 4
  },
  {
    weather: "aurora",
    mood: "惊喜",
    keywords: ["惊喜", "震撼", "奇妙", "新鲜", "不可思议", "被打动"],
    summary: "极光在心里展开",
    comfort: "把这份少见的光，认真记下来。",
    palette: ["#10243d", "#4ecdc4", "#e7b7ff"],
    speed: "slow",
    intensity: 4
  },
  {
    weather: "rainbow",
    mood: "释然",
    keywords: ["释然", "治愈", "雨过天晴", "彩虹", "恢复", "缓过来了"],
    summary: "雨后挂起彩虹",
    comfort: "你已经穿过刚才那阵雨了。",
    palette: ["#87d7eb", "#f8c56f", "#f37b8a"],
    speed: "slow",
    intensity: 3
  },
  {
    weather: "calm",
    mood: "平静",
    keywords: ["平静", "放松", "稳定", "舒服", "安心", "还好"],
    summary: "风很轻，天很稳",
    comfort: "保持这个节奏，让今天自然展开。",
    palette: ["#9ed8d8", "#f1e7c8", "#6c9a8b"],
    speed: "slow",
    intensity: 2
  },
  {
    weather: "sunny",
    mood: "开心",
    keywords: ["开心", "高兴", "快乐", "期待", "兴奋", "顺利"],
    summary: "心情正在放晴",
    comfort: "这束光很适合带去见更多人。",
    palette: ["#ffd166", "#f77f60", "#fff3b0"],
    speed: "medium",
    intensity: 4
  }
];

export function weatherLabel(weather: WeatherKind) {
  return WEATHER_LABELS[weather];
}

export function fallbackWeather(text: string): MoodWeather {
  const normalized = text.toLowerCase();
  const matched =
    fallbackMap.find((item) => item.keywords.some((keyword) => normalized.includes(keyword))) ??
    fallbackMap[fallbackMap.length - 1];

  return {
    mood: matched.mood,
    weather: matched.weather,
    summary: matched.summary,
    comfort: matched.comfort,
    palette: matched.palette,
    animation: {
      speed: matched.speed,
      intensity: matched.intensity
    },
    source: "fallback"
  };
}

function isHexColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

function isWeatherKind(value: unknown): value is WeatherKind {
  return (
    value === "sunny" ||
    value === "calm" ||
    value === "night" ||
    value === "anxious" ||
    value === "rainy" ||
    value === "storm" ||
    value === "foggy" ||
    value === "snow" ||
    value === "rainbow" ||
    value === "dust" ||
    value === "meteor" ||
    value === "aurora"
  );
}

export function normalizeWeatherPayload(payload: unknown, input: string): MoodWeather {
  if (!payload || typeof payload !== "object") {
    return fallbackWeather(input);
  }

  const data = payload as Partial<MoodWeather>;
  const fallback = fallbackWeather(input);
  const palette = Array.isArray(data.palette) ? data.palette.filter(isHexColor) : [];
  const intensity = Number(data.animation?.intensity);
  const speed = data.animation?.speed;

  return {
    mood: typeof data.mood === "string" && data.mood.trim() ? data.mood.slice(0, 8) : fallback.mood,
    weather: isWeatherKind(data.weather) ? data.weather : fallback.weather,
    summary:
      typeof data.summary === "string" && data.summary.trim()
        ? data.summary.slice(0, 28)
        : fallback.summary,
    comfort:
      typeof data.comfort === "string" && data.comfort.trim()
        ? data.comfort.slice(0, 42)
        : fallback.comfort,
    palette:
      palette.length >= 3
        ? (palette.slice(0, 4) as [string, string, string, ...string[]])
        : fallback.palette,
    animation: {
      speed: speed === "slow" || speed === "medium" || speed === "fast" ? speed : fallback.animation.speed,
      intensity: Number.isFinite(intensity) ? Math.min(5, Math.max(1, Math.round(intensity))) : fallback.animation.intensity
    },
    source: data.source === "ai" ? "ai" : fallback.source
  };
}

export async function requestMoodWeather(text: string): Promise<MoodWeather> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 13000);

  try {
    const response = await fetch("/api/mood-weather", {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    if (!response.ok) {
      throw new Error(`API failed: ${response.status}`);
    }

    const payload = await response.json();
    return normalizeWeatherPayload(payload, text);
  } catch {
    return fallbackWeather(text);
  } finally {
    window.clearTimeout(timeout);
  }
}
