export type WeatherKind =
  | "sunny"
  | "calm"
  | "night"
  | "anxious"
  | "rainy"
  | "storm"
  | "foggy"
  | "snow"
  | "rainbow"
  | "dust"
  | "meteor"
  | "aurora";
export type AnimationSpeed = "slow" | "medium" | "fast";
export type WeatherSource = "ai" | "fallback" | "preset";

export interface WeatherAnimationSettings {
  speed: AnimationSpeed;
  intensity: number;
}

export interface MoodWeather {
  mood: string;
  weather: WeatherKind;
  summary: string;
  comfort: string;
  palette: [string, string, string, ...string[]];
  animation: WeatherAnimationSettings;
  source?: WeatherSource;
}

export interface MoodHistoryItem extends MoodWeather {
  id: string;
  input: string;
}
