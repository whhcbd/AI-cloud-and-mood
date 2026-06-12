import type { MoodWeather } from "../types";

interface WeatherAnimationProps {
  weather: MoodWeather;
}

export function WeatherAnimation({ weather }: WeatherAnimationProps) {
  const intensity = weather.animation.intensity;
  const speedClass = `speed-${weather.animation.speed}`;

  return (
    <div className={`weather-scene weather-${weather.weather} ${speedClass}`} aria-hidden="true">
      <div className="sky-glow" />
      {(weather.weather === "sunny" || weather.weather === "calm") && (
        <>
          <div className="sun">
            {Array.from({ length: 10 }).map((_, index) => (
              <span key={index} style={{ rotate: `${index * 36}deg` }} />
            ))}
          </div>
          <div className="soft-cloud cloud-a" />
          <div className="soft-cloud cloud-b" />
        </>
      )}

      {weather.weather === "calm" && (
        <>
          {Array.from({ length: 5 }).map((_, index) => (
            <i
              className="breeze-line"
              key={`breeze-${index}`}
              style={{
                top: `${30 + index * 8}%`,
                animationDelay: `${index * 0.42}s`
              }}
            />
          ))}
          {Array.from({ length: 7 }).map((_, index) => (
            <i
              className="leaf"
              key={`leaf-${index}`}
              style={{
                left: `${12 + index * 11}%`,
                top: `${52 + (index % 3) * 8}%`,
                animationDelay: `${index * 0.32}s`
              }}
            />
          ))}
        </>
      )}

      {weather.weather === "night" && (
        <>
          <div className="moon" />
          {Array.from({ length: 18 }).map((_, index) => (
            <i
              className="star"
              key={`star-${index}`}
              style={{
                left: `${8 + ((index * 19) % 84)}%`,
                top: `${8 + ((index * 13) % 42)}%`,
                animationDelay: `${index * 0.18}s`
              }}
            />
          ))}
          <div className="sleep-cloud cloud-a" />
        </>
      )}

      {(weather.weather === "anxious" || weather.weather === "rainy" || weather.weather === "storm") && (
        <>
          <div className="storm-cloud cloud-a" />
          <div className="storm-cloud cloud-b" />
          <div className="storm-cloud cloud-c" />
          {Array.from({ length: intensity + 3 }).map((_, index) => (
            <i className="wind-line" key={`wind-${index}`} style={{ top: `${18 + index * 10}%` }} />
          ))}
        </>
      )}

      {weather.weather === "dust" && (
        <>
          {Array.from({ length: 8 }).map((_, index) => (
            <i
              className="dust-band"
              key={`dust-${index}`}
              style={{
                top: `${14 + index * 10}%`,
                animationDelay: `${index * 0.16}s`
              }}
            />
          ))}
          <div className="dust-sun" />
        </>
      )}

      {weather.weather === "rainy" &&
        Array.from({ length: 22 }).map((_, index) => (
          <i
            className="rain-drop"
            key={index}
            style={{
              left: `${(index * 13) % 96}%`,
              animationDelay: `${index * 0.09}s`
            }}
          />
        ))}

      {weather.weather === "storm" && (
        <>
          <div className="lightning lightning-a" />
          <div className="lightning lightning-b" />
        </>
      )}

      {weather.weather === "snow" &&
        Array.from({ length: 32 }).map((_, index) => (
          <i
            className="snowflake"
            key={`snow-${index}`}
            style={{
              left: `${(index * 11) % 96}%`,
              animationDelay: `${index * 0.12}s`,
              scale: `${0.7 + (index % 4) * 0.14}`
            }}
          />
        ))}

      {weather.weather === "rainbow" && (
        <>
          <div className="rainbow-arc" />
          <div className="rainbow-cloud cloud-a" />
          <div className="rainbow-cloud cloud-b" />
          {Array.from({ length: 12 }).map((_, index) => (
            <i
              className="sparkle"
              key={`rainbow-sparkle-${index}`}
              style={{
                left: `${12 + ((index * 17) % 72)}%`,
                top: `${20 + ((index * 23) % 52)}%`,
                animationDelay: `${index * 0.2}s`
              }}
            />
          ))}
        </>
      )}

      {weather.weather === "meteor" && (
        <>
          <div className="moon moon-small" />
          {Array.from({ length: 6 }).map((_, index) => (
            <i
              className="meteor"
              key={`meteor-${index}`}
              style={{
                top: `${12 + index * 12}%`,
                animationDelay: `${index * 0.55}s`
              }}
            />
          ))}
          {Array.from({ length: 14 }).map((_, index) => (
            <i
              className="star"
              key={`meteor-star-${index}`}
              style={{
                left: `${10 + ((index * 21) % 82)}%`,
                top: `${8 + ((index * 17) % 52)}%`
              }}
            />
          ))}
        </>
      )}

      {weather.weather === "aurora" && (
        <>
          <div className="aurora-ribbon aurora-a" />
          <div className="aurora-ribbon aurora-b" />
          <div className="aurora-ribbon aurora-c" />
          {Array.from({ length: 16 }).map((_, index) => (
            <i
              className="star"
              key={`aurora-star-${index}`}
              style={{
                left: `${6 + ((index * 23) % 88)}%`,
                top: `${8 + ((index * 11) % 45)}%`,
                animationDelay: `${index * 0.16}s`
              }}
            />
          ))}
        </>
      )}

      {weather.weather === "foggy" && (
        <>
          {Array.from({ length: 7 }).map((_, index) => (
            <i
              className="fog-band"
              key={index}
              style={{
                top: `${18 + index * 10}%`,
                animationDelay: `${index * 0.4}s`
              }}
            />
          ))}
          <div className="dim-sun" />
        </>
      )}

      <div className="horizon" />
    </div>
  );
}
