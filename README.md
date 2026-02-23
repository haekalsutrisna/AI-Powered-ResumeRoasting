# 🔥 Brutal CV Roaster

> An AI-powered CV roasting app that brutally (but constructively) tears apart your resume using Groq's blazing-fast LLM.

## Features

- 🎭 Three roast levels: Mild 😏, Savage 🔥, Nuclear ☢️
- 🤖 Powered by **Groq + Llama 3 70B**
- 📊 Structured feedback: verdict, red flags, roast, advice & rating
- 📋 Copy roast to clipboard
- ⚡ No database — fully stateless
- 🚀 Deploys free on Vercel Hobby Plan

---

## Getting Started

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd cvroasting
npm install
```

### 2. Set Your Groq API Key

Get a free key at [console.groq.com](https://console.groq.com).

```bash
cp .env.example .env.local
# Edit .env.local and set your key:
# GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxx
```

### 3. Run Locally

```bash
npm run dev
# Open http://localhost:3000
```

---

## Deploy to Vercel FREE (Hobby Plan)

### Via Vercel Dashboard

1. Push your repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Under **Environment Variables**, add:
   - `GROQ_API_KEY` = `gsk_xxxxxxxxxxxxxxxxxxxx`
5. Click **Deploy** — done! 🎉

### Via Vercel CLI

```bash
npm i -g vercel
vercel
# Follow prompts, then add env var:
vercel env add GROQ_API_KEY
vercel --prod
```

---

## Example API Request

```bash
curl -X POST http://localhost:3000/api/roast \
  -H "Content-Type: application/json" \
  -d '{
    "cvText": "John Smith\nSoftware Engineer\n\nEXPERIENCE\nWorked at various companies doing various things.\n\nSKILLS\nJava, etc.",
    "level": "savage"
  }'
```

**Response:**

```json
{
  "overall": "This CV reads like it was written during a fire drill...",
  "redFlags": [
    "Zero quantifiable achievements",
    "Vague skill list with no depth",
    "No contact information provided"
  ],
  "roast": "Congratulations, you've somehow made experience sound like a mystery box...",
  "advice": "Add numbers to your achievements, expand your skills with context...",
  "rating": 3
}
```

---

## Project Structure

```
/app
  /api/roast/route.ts   ← API route (Node.js runtime)
  layout.tsx
  page.tsx
  globals.css
/components
  RoastCard.tsx
  Loader.tsx
/lib
  groq.ts               ← Groq client (server-side only)
.env.example
tailwind.config.ts
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | ✅ Yes | Your Groq API key from console.groq.com |

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Groq SDK** (`groq-sdk`)
- **Llama 3 70B** model

## License

MIT
