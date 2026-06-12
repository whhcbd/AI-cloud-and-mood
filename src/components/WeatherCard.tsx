import type { CSSProperties } from "react";
import type { MoodWeather } from "../types";
import { weatherLabel } from "../moodWeather";
import { WeatherAnimation } from "./WeatherAnimation";

interface WeatherCardProps {
  weather: MoodWeather;
  input: string;
  loading?: boolean;
}

const sourceLabel = {
  ai: "AI 生成",
  fallback: "本地兜底",
  preset: "预置展示"
};

export function WeatherCard({ weather, input, loading = false }: WeatherCardProps) {
  const [first, second, third] = weather.palette;

  return (
    <section
      className={`weather-card weather-card-${weather.weather} ${loading ? "is-loading" : ""}`}
      style={{
        "--tone-a": first,
        "--tone-b": second,
        "--tone-c": third
      } as CSSProperties}
      aria-live="polite"
    >
      <WeatherAnimation weather={weather} />
      <div className="card-shade" />
      <div className="card-content">
        <div className="card-topline">
          <span>{weatherLabel(weather.weather)}</span>
          <span>{sourceLabel[weather.source ?? "fallback"]}</span>
        </div>
        <div>
          <p className="mood-label">{weather.mood}</p>
          <h2>{weather.summary}</h2>
        </div>
        <p className="comfort">{weather.comfort}</p>
        <div className="input-echo">
          <span>输入</span>
          <p>{input || "我今天很开心，感觉一切都很顺利"}</p>
        </div>
      </div>
    </section>
  );
}
