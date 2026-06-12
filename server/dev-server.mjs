import express from "express";
import { createServer as createViteServer } from "vite";
import { registerMoodWeatherRoute } from "./mood-weather.mjs";

const app = express();
const port = Number(process.env.PORT || 5173);

app.use(express.json({ limit: "1mb" }));
registerMoodWeatherRoute(app);

const vite = await createViteServer({
  server: { middlewareMode: true },
  appType: "spa"
});

app.use(vite.middlewares);

app.listen(port, "127.0.0.1", () => {
  console.log(`AI情绪天气站 running at http://127.0.0.1:${port}`);
});
