# InterviewAI — Generative AI Mock Interviewer

> An AI-powered mock interview platform built with **Next.js 16**, **Google Gemini AI**, **Firebase**, and **Tailwind CSS v4**. Practice technical, behavioral, and general interviews with adaptive questioning and instant feedback.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![Gemini AI](https://img.shields.io/badge/Gemini-AI-blue?logo=google)](https://aistudio.google.com)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-orange?logo=firebase)](https://firebase.google.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss)](https://tailwindcss.com)

---

## ✨ Features

- ✅ **Adaptive AI Questioning** — Follow-up questions adapt based on your previous answers
- ✅ **3 Interview Types** — Technical, Behavioral, General
- ✅ **3 Difficulty Levels** — Beginner, Intermediate, Advanced
- ✅ **Real-Time Scoring** — Each answer scored 0–100 with strengths & weaknesses
- ✅ **Detailed Feedback** — Actionable coaching feedback + sample ideal answers
- ✅ **Interview Summary** — Overall score gauge, per-question breakdown, improvement suggestions
- ✅ **Progress Tracking** — Score history chart across past interviews
- ✅ **Firebase Auth** — Google Sign-In and Email/Password
- ✅ **Dark/Light Theme** — Persisted in localStorage
- ✅ **Responsive Design** — Works on all screen sizes
- ✅ **Loading States** — Typing indicator while AI thinks

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| AI | Google Gemini 1.5 Flash |
| Styling | Tailwind CSS v4 |
| Auth | Firebase Authentication |
| Database | Firebase Firestore |
| Charts | Recharts |
| Icons | Lucide React |
| Toasts | React Hot Toast |
| Deployment | Vercel |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- A [Google Gemini API key](https://aistudio.google.com)
- A [Firebase project](https://console.firebase.google.com) with Auth + Firestore enabled

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/generative-ai-mock-interview.git
cd generative-ai-mock-interview
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in your values:

```env
GEMINI_API_KEY=your_gemini_api_key_here

NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### 4. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project (or use existing)
3. Enable **Authentication** → Sign-in methods → **Google** + **Email/Password**
4. Enable **Firestore Database** → Start in **production mode**
5. Add Firestore security rules (see below)
6. Copy your Firebase config to `.env.local`

#### Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/interviews/{interviewId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/interview/
│   │   ├── start/route.js      # POST – Start interview, get first question
│   │   ├── next/route.js       # POST – Get next adaptive question
│   │   ├── analyze/route.js    # POST – Score and analyze answer
│   │   └── history/route.js    # GET/POST – Fetch/save interview history
│   ├── dashboard/page.tsx      # Main interview interface (setup → chat → summary)
│   ├── history/page.tsx        # Past interview history with chart
│   ├── login/page.tsx          # Google + Email/Password auth
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Landing page
│   └── globals.css             # Tailwind v4 + custom design tokens
├── components/
│   ├── InterviewSetup.jsx      # 3-step setup form
│   ├── InterviewChat.jsx       # Chat bubble Q&A interface
│   ├── FeedbackCard.jsx        # Expandable per-answer feedback
│   ├── InterviewSummary.jsx    # Final report with SVG score gauge
│   ├── ProgressChart.jsx       # Recharts line chart
│   └── Navbar.jsx              # Sticky nav with theme toggle
├── lib/
│   ├── firebase.js             # Firebase singleton + helpers
│   ├── gemini.js               # Gemini AI client + helpers
│   └── prompts.js              # All AI prompt templates
└── context/
    ├── AuthContext.jsx         # Firebase auth state provider
    └── ThemeContext.jsx        # Dark/light theme provider
```

---

## 📡 API Endpoints

### `POST /api/interview/start`
Start a new interview and get the first question.

**Body:**
```json
{ "type": "technical", "level": "intermediate", "role": "Full-Stack Developer" }
```

**Response:**
```json
{ "question": "Can you explain the difference between REST and GraphQL?" }
```

---

### `POST /api/interview/next`
Get the next adaptive question based on the previous answer.

**Body:**
```json
{
  "prevQuestion": "...",
  "answer": "...",
  "questionCount": 3,
  "type": "technical",
  "level": "intermediate",
  "role": "Full-Stack Developer"
}
```

**Response:**
```json
{ "question": "Next question...", "complete": false }
// or
{ "complete": true }
```

---

### `POST /api/interview/analyze`
Score and analyze a candidate's answer.

**Body:**
```json
{ "question": "...", "answer": "...", "role": "...", "level": "..." }
```

**Response:**
```json
{
  "score": 78,
  "strengths": ["Clear explanation", "Good examples"],
  "weaknesses": ["Missing edge cases"],
  "feedback": "Your answer demonstrates...",
  "sampleAnswer": "A strong answer would include..."
}
```

---

### `GET /api/interview/history`
Fetch past interviews for authenticated user.

**Headers:** `x-user-id: <firebase_uid>`

**Response:**
```json
{ "interviews": [...] }
```

---

### `POST /api/interview/history`
Save a completed interview and generate summary.

**Body:**
```json
{
  "uid": "firebase_uid",
  "type": "technical",
  "level": "intermediate",
  "role": "Full-Stack Developer",
  "qa": [{ "question": "...", "answer": "...", "score": 75 }]
}
```

---

## 🔒 Firestore Schema

```
users/{uid}/
  interviews/{interviewId}/
    type: "technical" | "behavioral" | "general"
    level: "beginner" | "intermediate" | "advanced"
    role: string (optional)
    date: Timestamp
    questions: Array<{ question, answer, score, feedback, strengths, weaknesses, sampleAnswer }>
    overallScore: number (0-100)
    strengths: string[]
    weaknesses: string[]
    suggestions: string[]
    summary: string
```

---

## 🚢 Deployment to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import your repository
3. Add all environment variables from `.env.local` to Vercel's Environment Variables
4. Deploy! Vercel auto-detects Next.js and configures everything.

```bash
# Or deploy via CLI
npx vercel --prod
```

---

## 🎨 Design System

- **Primary:** Violet → Indigo gradient (`from-violet-600 to-indigo-600`)
- **Dark Mode:** Class-based (`dark` on `<html>`) via `ThemeContext`
- **Animations:** CSS keyframes in `globals.css` (`fadeIn`, `slideUp`, `float`, `glow`)
- **Font:** Inter (Google Fonts)
- **Glassmorphism:** `.glass` utility class

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

MIT License — feel free to use this project for your portfolio or internship.

---

Built with ❤️ for **Internee.pk** · Powered by **Google Gemini AI**
