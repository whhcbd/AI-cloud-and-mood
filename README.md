# AI情绪天气站

把一句心情描述转换成动态天气卡片的开放日 demo。

## 运行

```bash
npm install
npm run dev
```

打开 `http://127.0.0.1:5173`。

## 配置云雾

复制 `.env.example` 为 `.env.local`，填入老师发送的配置：

```bash
YUNWU_API_KEY=...
YUNWU_BASE_URL=...
YUNWU_MODEL=...
```

没有配置或接口失败时，前端会自动使用本地关键词规则生成卡片。

## 脚本

```bash
npm run build
npm start
```

`PROMPTS.md` 是开放日给参观者实操使用的提示词材料。
