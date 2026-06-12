import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { registerMoodWeatherRoute } from "./mood-weather.mjs";

const app = express();
const port = Number(process.env.PORT || 4173);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

app.use(express.json({ limit: "1mb" }));
registerMoodWeatherRoute(app);
app.use(express.static(dist));
app.use((_request, response) => {
  response.sendFile(path.join(dist, "index.html"));
});

app.listen(port, "127.0.0.1", () => {
  console.log(`AI情绪天气站 preview running at http://127.0.0.1:${port}`);
});
