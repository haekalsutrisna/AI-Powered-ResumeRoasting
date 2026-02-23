# 🔥 Brutal CV Roaster
![alt text](image.png)

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Groq](https://img.shields.io/badge/AI-Groq_Cloud-orange?style=for-the-badge&logo=google-gemini)](https://groq.com/)

An AI-powered CV roasting application that brutally (but constructively) analyzes your resume using Groq's blazing-fast inference engine. Get savage feedback, red flag detection, and actionable career advice in seconds.

---

## ✨ Features

- 🎭 **Dynamic Roast Levels**: Choose between `Mild 😏`, `Savage 🔥`, or `Nuclear ☢️`.
- ⚡ **Ultra-Fast AI**: Powered by **Groq Cloud** and **Llama 3** for near-instant results.
- 📋 **Comprehensive Analysis**:
  - **Overall Verdict**: A punchy summary of your CV's impact.
  - **Red Flags**: Bullet points highlighting critical areas for improvement.
  - **The Roast**: A memorable, humorous piece of feedback.
  - **Actionable Advice**: Practical steps to level up your resume.
  - **Brutal Rating**: An honest 1-10 career score.
- ☁️ **Serverless Ready**: Designed for deployment on Vercel's Edge/Serverless functions.
- 🔒 **Privacy Focused**: No database, no file storage — text is processed statelessly.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A [Groq API Key](https://console.groq.com)

### 1. Installation

```bash
git clone <your-repo-url>
cd cvroasting
npm install
```

### 2. Environment Setup

Copy the example environment file and add your credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama3-70b-8192  # Optional: defaults to llama3-70b-8192
```

### 3. Development Mode

```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to start roasting.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Engine**: [Groq SDK](https://github.com/groq/groq-typescript)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 📡 API Documentation

### POST `/api/roast`

Analyze CV text programmatically.

**Request Body:**
```json
{
  "cvText": "Full CV text content here...",
  "level": "savage"
}
```

**Levels:** `mild`, `savage`, `nuclear`

**Response Example:**
```json
{
  "overall": "This CV reads like it was written during a fire drill...",
  "redFlags": ["Zero quantifiable achievements", "Vague skill list"],
  "roast": "Congratulations, you've made experience sound like a mystery box...",
  "advice": "Add numbers to your achievements, expand your skills with context...",
  "rating": 3
}
```

---

## 📂 Project Structure

```bash
/app
  /api/roast/route.ts   # API logic & Groq integration
  layout.tsx            # Root layout & Metadata
  page.tsx              # Main UI & State handling
/components
  RoastCard.tsx         # UI component for AI response
  Loader.tsx            # Animated loading state
/lib
  groq.ts               # Groq client singleton
```

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Made with 🔥 for better resumes.
</p>
