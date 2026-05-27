# TikTok Creator Scorecard 🎯

AI-powered performance analysis for TikTok Shop creators.

## What it does

Paste a TikTok creator's handle and get an instant AI-generated scorecard
across 5 key performance dimensions — the same signals a top TikTok Shop
agency uses to coach their creators.

**Scorecard dimensions:**
- 🎣 Hook Quality
- 📅 Posting Consistency
- 💬 Engagement Potential
- 🎯 Content-Market Fit
- 📈 Trend Awareness

Each dimension gets a score from 1–10 with a one-sentence AI explanation.

## Why I built this

Built as a proof-of-concept while building [SpreadableAI](spreadableai.com) —
an AI operating system for TikTok Shop agencies.

Agencies manage 5,000+ creators with no scalable way to give feedback on
content performance. SpreadableAI automates that feedback loop. This tool
is a lightweight version of our core feedback engine.

## Live Demo

🔗 [Try it here](https://tiktok-creator-scorecard.vercel.app/)

## Tech Stack

- Next.js 14
- Tailwind CSS
- Google Gemini API (gemini-2.5-flash)
- Deployed on Vercel

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment file and add your Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey):

   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) and enter a TikTok creator handle.
