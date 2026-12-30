# Weather AI

A modern Next.js App Router weather dashboard providing live global forecasts, interactive hourly charts, and smart weather recommendations.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) & React 19
- **Weather Data:** [Open-Meteo](https://open-meteo.com/) (free, no API key required)
- **AI Recommendations:** OpenAI SDK v7 (supports OpenAI or free-tier OpenAI-compatible providers like Google Gemini, Groq, and OpenRouter, with built-in rule-based fallback recommendations)
- **Charts & Icons:** Recharts & Lucide React
- **Styling:** Tailwind CSS 3.4
- **Testing:** Vitest

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` (or `.env`) and optionally add an AI API key:
   ```bash
   cp .env.example .env.local
   ```

   Free-tier OpenAI-compatible provider examples:
   - **Google Gemini (free tier):**
     ```env
     OPENAI_API_KEY=your_gemini_api_key
     OPENAI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
     OPENAI_MODEL=gemini-3.5-flash-lite
     ```
   - **Groq (free tier):**
     ```env
     OPENAI_API_KEY=your_groq_api_key
     OPENAI_BASE_URL=https://api.groq.com/openai/v1
     OPENAI_MODEL=llama-3.1-8b-instant
     ```
   - **OpenRouter (free models):**
     ```env
     OPENAI_API_KEY=your_openrouter_api_key
     OPENAI_BASE_URL=https://openrouter.ai/api/v1
     OPENAI_MODEL=meta-llama/llama-3.2-3b-instruct:free
     ```

   If no AI key is provided (or the provider errors/times out), the app automatically falls back to deterministic weather tips based on temperature, rain probability, UV index, wind speed, and humidity.

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create an optimized production build
- `npm run start` — serve the production build
- `npm test` — run unit tests with Vitest

## Deployment

Deploy directly on [Vercel](https://vercel.com/). Add your optional `OPENAI_API_KEY` (and `OPENAI_BASE_URL` / `OPENAI_MODEL` if using a free-tier compatible provider) in the Vercel project environment settings.
