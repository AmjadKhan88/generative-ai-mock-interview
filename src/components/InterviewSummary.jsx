'use client';

/**
 * components/InterviewSummary.jsx
 * Final interview summary report with overall score, per-question breakdown,
 * strengths, weaknesses, and improvement suggestions.
 */

import { Trophy, TrendingUp, AlertCircle, Lightbulb, RotateCcw, History, CheckCircle, XCircle } from 'lucide-react';
import Link from 'next/link';

function ScoreGauge({ score }) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;
  const color =
    score >= 80 ? '#10b981'
    : score >= 60 ? '#f59e0b'
    : '#ef4444';

  return (
    <div className="relative flex items-center justify-center h-40 w-40">
      <svg className="rotate-[-90deg]" width="140" height="140" viewBox="0 0 140 140">
        <circle
          cx="70" cy="70" r="54"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          className="text-slate-100 dark:text-slate-800"
        />
        <circle
          cx="70" cy="70" r="54"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-4xl font-bold text-slate-900 dark:text-white">{score}</span>
        <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">/ 100</span>
      </div>
    </div>
  );
}

function ScoreLabel({ score }) {
  if (score >= 85) return <span className="text-emerald-500 font-semibold">Outstanding 🎉</span>;
  if (score >= 70) return <span className="text-blue-500 font-semibold">Good Performance 👍</span>;
  if (score >= 55) return <span className="text-amber-500 font-semibold">Needs Improvement 📈</span>;
  return <span className="text-rose-500 font-semibold">Keep Practicing 💪</span>;
}

export default function InterviewSummary({ summary, qaHistory, config, onRestart }) {
  if (!summary) return null;

  const { overallScore, strengths, weaknesses, suggestions, summary: summaryText } = summary;

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 pb-10">
      {/* Overall Score Card */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/80 p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <ScoreGauge score={overallScore} />
            <ScoreLabel score={overallScore} />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start mb-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Interview Complete!</h2>
            </div>
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 capitalize">
                {config?.type} Interview
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 capitalize">
                {config?.level} Level
              </span>
              {config?.role && (
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300">
                  {config.role}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{summaryText}</p>
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/40 bg-emerald-50 dark:bg-emerald-900/10 p-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-5 w-5 text-emerald-500" />
            <h3 className="font-semibold text-emerald-700 dark:text-emerald-400">Key Strengths</h3>
          </div>
          <ul className="space-y-2">
            {strengths?.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-rose-200 dark:border-rose-800/40 bg-rose-50 dark:bg-rose-900/10 p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="h-5 w-5 text-rose-500" />
            <h3 className="font-semibold text-rose-700 dark:text-rose-400">Areas to Improve</h3>
          </div>
          <ul className="space-y-2">
            {weaknesses?.map((w, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <XCircle className="h-4 w-4 text-rose-500 flex-shrink-0 mt-0.5" />
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Suggestions */}
      {suggestions?.length > 0 && (
        <div className="rounded-2xl border border-amber-200 dark:border-amber-800/40 bg-amber-50 dark:bg-amber-900/10 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            <h3 className="font-semibold text-amber-700 dark:text-amber-400">Actionable Suggestions</h3>
          </div>
          <ul className="space-y-2">
            {suggestions.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-200 dark:bg-amber-800/50 text-amber-700 dark:text-amber-400 text-xs font-bold mt-0.5">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Per-question breakdown */}
      {qaHistory?.length > 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/80 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/50">
            <h3 className="font-semibold text-slate-900 dark:text-white">Question Breakdown</h3>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
            {qaHistory.map((item, i) => (
              <div key={i} className="px-5 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">Q{i + 1}</p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-1 line-clamp-2">{item.question}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{item.answer}</p>
                  </div>
                  <div className={`flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-xl text-sm font-bold ${
                    item.score >= 80 ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                    : item.score >= 60 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                    : 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400'
                  }`}>
                    {item.score}
                  </div>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-700">
                  <div
                    className={`h-full rounded-full ${
                      item.score >= 80 ? 'bg-emerald-500' : item.score >= 60 ? 'bg-amber-400' : 'bg-rose-500'
                    }`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={onRestart}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
        >
          <RotateCcw className="h-5 w-5" />
          Start New Interview
        </button>
        <Link
          href="/history"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-200 hover:scale-[1.01]"
        >
          <History className="h-5 w-5" />
          View History
        </Link>
      </div>
    </div>
  );
}
