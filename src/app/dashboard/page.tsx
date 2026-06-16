'use client';

/**
 * app/dashboard/page.tsx — Main Interview Interface
 * State machine: setup → interviewing → summary
 * Handles all API calls and Firestore saves.
 */

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { User } from 'firebase/auth';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import InterviewSetup from '@/components/InterviewSetup';
import InterviewChat from '@/components/InterviewChat';
import InterviewSummary from '@/components/InterviewSummary';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

type Phase = 'setup' | 'interviewing' | 'summary';

interface Message {
  role: 'ai' | 'user';
  content: string;
  feedback?: Record<string, unknown>;
  questionNumber?: number;
}

interface QARecord {
  question: string;
  answer: string;
  score: number;
  feedback: string;
  strengths: string[];
  weaknesses: string[];
  sampleAnswer: string;
}

interface Config {
  type: string;
  level: string;
  role: string;
}

export default function DashboardPage() {
  const { user: rawUser, loading } = useAuth();
  // Cast to Firebase User | null — useAuth's JSX context infers null from useState(null)
  const user = rawUser as User | null;
  const router = useRouter();

  const [phase, setPhase] = useState<Phase>('setup');
  const [config, setConfig] = useState<Config | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isAILoading, setIsAILoading] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);
  const [qaHistory, setQAHistory] = useState<QARecord[]>([]);
  const [summary, setSummary] = useState<Record<string, unknown> | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  // ── Start the interview ─────────────────────────────────────────────────────
  const handleStart = async (cfg: Config) => {
    setConfig(cfg);
    setIsAILoading(true);
    setPhase('interviewing');
    setMessages([]);
    setQAHistory([]);
    setQuestionCount(0);

    try {
      const res = await fetch('/api/interview/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cfg),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setMessages([{ role: 'ai', content: data.question }]);
      setQuestionCount(1);
    } catch (err) {
      toast.error('Failed to start interview. Please check your API key.');
      setPhase('setup');
    } finally {
      setIsAILoading(false);
    }
  };

  // ── User submits an answer ──────────────────────────────────────────────────
  const handleSendAnswer = async (answer: string) => {
    if (!config) return;

    const currentQuestion = messages.filter((m) => m.role === 'ai').at(-1)?.content || '';
    const currentQNum = questionCount;

    // Immediately show user message
    setMessages((prev) => [...prev, { role: 'user', content: answer }]);
    setIsAILoading(true);

    try {
      // Analyze the answer
      const analyzeRes = await fetch('/api/interview/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion,
          answer,
          role: config.role,
          level: config.level,
        }),
      });
      const feedback = await analyzeRes.json();
      if (!analyzeRes.ok) throw new Error(feedback.error);

      // Attach feedback to the user message
      setMessages((prev) =>
        prev.map((m, i) =>
          i === prev.length - 1
            ? { ...m, feedback, questionNumber: currentQNum }
            : m
        )
      );

      // Save Q&A record
      const qaRecord: QARecord = {
        question: currentQuestion,
        answer,
        score: feedback.score,
        feedback: feedback.feedback,
        strengths: feedback.strengths,
        weaknesses: feedback.weaknesses,
        sampleAnswer: feedback.sampleAnswer,
      };
      const updatedQA = [...qaHistory, qaRecord];
      setQAHistory(updatedQA);

      // Get next question
      const nextRes = await fetch('/api/interview/next', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prevQuestion: currentQuestion,
          answer,
          questionCount: currentQNum,
          type: config.type,
          level: config.level,
          role: config.role,
        }),
      });
      const nextData = await nextRes.json();
      if (!nextRes.ok) throw new Error(nextData.error);

      if (nextData.complete) {
        await finishInterview(updatedQA, config);
      } else {
        setMessages((prev) => [...prev, { role: 'ai', content: nextData.question }]);
        setQuestionCount((c) => c + 1);
      }
    } catch (err) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsAILoading(false);
    }
  };

  // ── End interview (early or complete) ──────────────────────────────────────
  const finishInterview = async (qa: QARecord[], cfg: Config) => {
    if (qa.length === 0) {
      toast.error('No questions answered — please answer at least one question.');
      setPhase('setup');
      return;
    }

    setIsSaving(true);
    try {
      const res = await fetch('/api/interview/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uid: user.uid,
          type: cfg.type,
          level: cfg.level,
          role: cfg.role,
          qa,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setSummary(data.summary);
      setPhase('summary');
      toast.success('Interview saved! 🎉');
    } catch (err) {
      toast.error('Failed to generate summary. Showing local results.');
      // Fallback: compute local average score
      const avg = Math.round(qa.reduce((s, q) => s + q.score, 0) / qa.length);
      setSummary({ overallScore: avg, strengths: [], weaknesses: [], suggestions: [], summary: '' });
      setPhase('summary');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEndEarly = () => {
    if (qaHistory.length === 0) {
      toast('Start answering questions first!', { icon: '💡' });
      return;
    }
    toast('Ending interview early…');
    finishInterview(qaHistory, config!);
  };

  const handleRestart = () => {
    setPhase('setup');
    setConfig(null);
    setMessages([]);
    setQAHistory([]);
    setSummary(null);
    setQuestionCount(0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-grid">
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* ── SETUP ── */}
        {phase === 'setup' && (
          <div className="flex-1 flex items-center justify-center px-4 py-12 animate-fadeIn">
            <div className="w-full">
              <div className="text-center mb-10">
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
                  Start Your Mock Interview
                </h1>
                <p className="text-slate-500 dark:text-slate-400">
                  Configure your session and get adaptive AI questions
                </p>
              </div>
              <InterviewSetup onStart={handleStart} />
            </div>
          </div>
        )}

        {/* ── INTERVIEWING ── */}
        {phase === 'interviewing' && (
          <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full px-4 py-4 animate-fadeIn">
            {config && (
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 capitalize">
                  {config.type}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 capitalize">
                  {config.level}
                </span>
                {config.role && (
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300">
                    {config.role}
                  </span>
                )}
              </div>
            )}
            <div className="flex-1 rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-xl overflow-hidden" style={{ minHeight: '500px' }}>
              {isSaving ? (
                <div className="flex-1 flex flex-col items-center justify-center h-full py-20 gap-4">
                  <Loader2 className="h-10 w-10 text-violet-500 animate-spin" />
                  <p className="text-slate-500 dark:text-slate-400 font-medium">Generating your report…</p>
                </div>
              ) : (
                <InterviewChat
                  messages={messages}
                  onSendAnswer={handleSendAnswer}
                  isLoading={isAILoading}
                  questionCount={questionCount}
                  onEndInterview={handleEndEarly}
                />
              )}
            </div>
          </div>
        )}

        {/* ── SUMMARY ── */}
        {phase === 'summary' && (
          <div className="flex-1 px-4 py-8 animate-fadeIn">
            <InterviewSummary
              summary={summary}
              qaHistory={qaHistory}
              config={config}
              onRestart={handleRestart}
            />
          </div>
        )}
      </main>
    </div>
  );
}
