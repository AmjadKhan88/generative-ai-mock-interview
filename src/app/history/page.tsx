'use client';

/**
 * app/history/page.tsx — Interview History Page
 * Shows score chart, list of past interviews, expandable details.
 * Protected route — redirects to /login if unauthenticated.
 */

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import ProgressChart from '@/components/ProgressChart';
import {
  Loader2, Calendar, ChevronDown, ChevronUp, Trophy,
  BarChart3, ClipboardList, Play,
} from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

interface Interview {
  id: string;
  type: string;
  level: string;
  role?: string;
  date?: { toDate?: () => Date; seconds?: number };
  overallScore: number;
  strengths?: string[];
  weaknesses?: string[];
  suggestions?: string[];
  summary?: string;
  questions?: Array<{ question: string; answer: string; score: number }>;
}

function ScoreBadge({ score }: { score: number }) {
  const cls =
    score >= 80 ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
    : score >= 60 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
    : 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400';
  return (
    <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-sm font-bold ${cls}`}>
      <Trophy className="h-3.5 w-3.5" />
      {score}
    </span>
  );
}

function formatDate(date: Interview['date']) {
  if (!date) return 'Unknown date';
  try {
    if (typeof date.toDate === 'function') return date.toDate().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    if (date.seconds) return new Date(date.seconds * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch { /* ignore */ }
  return 'Unknown date';
}

export default function HistoryPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }
    if (user) fetchHistory();
  }, [user, loading]);

  const fetchHistory = async () => {
    if (!user) return;
    setIsFetching(true);
    try {
      const res = await fetch('/api/interview/history', {
        headers: { 'x-user-id': user.uid },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setInterviews(data.interviews || []);
    } catch {
      toast.error('Failed to load interview history');
    } finally {
      setIsFetching(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  const avgScore = interviews.length
    ? Math.round(interviews.reduce((s, iv) => s + iv.overallScore, 0) / interviews.length)
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-grid">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Interview History</h1>
            <p className="mt-1 text-slate-500 dark:text-slate-400">
              {interviews.length} interview{interviews.length !== 1 ? 's' : ''} completed
            </p>
          </div>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-md shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-200 hover:scale-105"
          >
            <Play className="h-4 w-4" />
            New Interview
          </Link>
        </div>

        {/* Stats cards */}
        {interviews.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: 'Total Interviews', value: interviews.length, icon: ClipboardList, color: 'text-violet-500' },
              { label: 'Average Score', value: `${avgScore}/100`, icon: BarChart3, color: 'text-indigo-500' },
              { label: 'Best Score', value: `${Math.max(...interviews.map((i) => i.overallScore))}/100`, icon: Trophy, color: 'text-amber-500' },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/80 p-4">
                <Icon className={`h-5 w-5 ${color} mb-2`} />
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Score Chart */}
        {interviews.length > 1 && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/80 p-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-violet-500" />
              Score Progress
            </h2>
            <ProgressChart interviews={interviews} />
          </div>
        )}

        {/* Interview list */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/80 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/50">
            <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-violet-500" />
              All Interviews
            </h2>
          </div>

          {isFetching ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-7 w-7 text-violet-500 animate-spin" />
            </div>
          ) : interviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center px-4">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/30 dark:to-indigo-900/30 flex items-center justify-center mb-4">
                <ClipboardList className="h-8 w-8 text-violet-500" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No interviews yet</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Complete your first mock interview to see your results here.</p>
              <Link
                href="/dashboard"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-200"
              >
                Start First Interview
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
              {interviews.map((iv) => (
                <div key={iv.id} className="animate-fadeIn">
                  {/* Row */}
                  <button
                    onClick={() => setExpandedId(expandedId === iv.id ? null : iv.id)}
                    className="w-full flex items-center gap-4 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors text-left"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 capitalize">
                          {iv.type}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 capitalize">
                          {iv.level}
                        </span>
                        {iv.role && (
                          <span className="text-xs text-slate-500 dark:text-slate-400 truncate">{iv.role}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(iv.date)}
                      </div>
                    </div>
                    <ScoreBadge score={iv.overallScore} />
                    {expandedId === iv.id
                      ? <ChevronUp className="h-4 w-4 text-slate-400 flex-shrink-0" />
                      : <ChevronDown className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    }
                  </button>

                  {/* Expanded detail */}
                  {expandedId === iv.id && (
                    <div className="px-5 pb-5 space-y-4 bg-slate-50/50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-700/40">
                      {iv.summary && (
                        <p className="pt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{iv.summary}</p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {iv.strengths && iv.strengths.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">Strengths</p>
                            <ul className="space-y-1">
                              {iv.strengths.map((s, i) => (
                                <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
                                  <span className="text-emerald-500 mt-0.5">✓</span> {s}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {iv.weaknesses && iv.weaknesses.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-2">Areas to Improve</p>
                            <ul className="space-y-1">
                              {iv.weaknesses.map((w, i) => (
                                <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
                                  <span className="text-rose-500 mt-0.5">✗</span> {w}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Per-question mini scores */}
                      {iv.questions && iv.questions.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Questions</p>
                          <div className="space-y-2">
                            {iv.questions.map((q, i) => (
                              <div key={i} className="flex items-center gap-3">
                                <span className="text-xs text-slate-400 w-6 flex-shrink-0">Q{i+1}</span>
                                <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700">
                                  <div
                                    className={`h-full rounded-full ${q.score >= 80 ? 'bg-emerald-500' : q.score >= 60 ? 'bg-amber-400' : 'bg-rose-500'}`}
                                    style={{ width: `${q.score}%` }}
                                  />
                                </div>
                                <span className="text-xs font-medium text-slate-600 dark:text-slate-400 w-8 text-right">{q.score}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
