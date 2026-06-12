import { FormEvent, useMemo, useState } from "react";
import { exampleInputs, presets, requestMoodWeather } from "./moodWeather";
import type { MoodHistoryItem, MoodWeather } from "./types";
import { WeatherCard } from "./components/WeatherCard";

const initialInput = exampleInputs[0];
const initialWeather: MoodWeather = presets[0];

function App() {
  const [input, setInput] = useState(initialInput);
  const [activeInput, setActiveInput] = useState(initialInput);
  const [weather, setWeather] = useState<MoodWeather>(initialWeather);
  const [history, setHistory] = useState<MoodHistoryItem[]>([]);
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  async function generate(text: string) {
    const cleanText = text.trim();
    if (!cleanText) {
      return;
    }

    setLoading(true);
    setActiveInput(cleanText);

    const nextWeather = await requestMoodWeather(cleanText);
    setWeather(nextWeather);
    setHistory((items) => [
      {
        ...nextWeather,
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        input: cleanText
      },
      ...items
    ].slice(0, 5));
    setLoading(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void generate(input);
  }

  function applyExample(example: string) {
    setInput(example);
    void generate(example);
  }

  return (
    <main className="app-shell">
      <section className="workspace">
        <div className="control-panel">
          <div className="brand-lockup">
            <span>AI Mood Weather</span>
            <h1>AI情绪天气站</h1>
            <p>输入一句今天的心情，生成一张会动的天气明信片。</p>
          </div>

          <form className="mood-form" onSubmit={handleSubmit}>
            <label htmlFor="mood-input">心情描述</label>
            <textarea
              id="mood-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={120}
              placeholder="例如：有点焦虑，不知道考试结果怎么样"
            />
            <div className="form-row">
              <span>{input.trim().length}/120</span>
              <button type="submit" disabled={!canSubmit}>
                {loading ? "生成中" : "生成天气"}
              </button>
            </div>
          </form>

          <div className="examples">
            <p>现场示例</p>
            <div className="example-list">
              {exampleInputs.map((example) => (
                <button key={example} type="button" onClick={() => applyExample(example)}>
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>

        <WeatherCard weather={weather} input={activeInput} loading={loading} />

        <aside className="history-panel">
          <div className="history-title">
            <span>最近生成</span>
            <strong>{history.length}</strong>
          </div>
          <div className="history-list">
            {history.length === 0 ? (
              <p className="empty-history">生成后会保留最近 5 条，方便连续展示。</p>
            ) : (
              history.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setWeather(item);
                    setInput(item.input);
                    setActiveInput(item.input);
                  }}
                >
                  <span>{item.mood}</span>
                  <p>{item.summary}</p>
                </button>
              ))
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}

export default App;
