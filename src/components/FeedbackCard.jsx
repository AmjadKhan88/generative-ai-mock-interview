'use client';

/**
 * components/FeedbackCard.jsx
 * Expandable card displaying per-answer AI feedback with score, 
 * strengths, weaknesses, and sample answer.
 */

import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, XCircle, Lightbulb, Star } from 'lucide-react';

function ScoreBadge({ score }) {
  const color =
    score >= 80 ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30'
    : score >= 60 ? 'text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30'
    : 'text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/30';

  const label =
    score >= 80 ? 'Excellent'
    : score >= 60 ? 'Good'
    : score >= 40 ? 'Fair'
    : 'Needs Work';

  return (
    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold ${color}`}>
      <Star className="h-3.5 w-3.5" />
      {score}/100 · {label}
    </div>
  );
}

function ScoreBar({ score }) {
  const barColor =
    score >= 80 ? 'from-emerald-500 to-teal-500'
    : score >= 60 ? 'from-amber-400 to-orange-500'
    : 'from-rose-500 to-pink-500';

  return (
    <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
      <div
        className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-1000 ease-out`}
        style={{ width: `${score}%` }}
      />
    </div>
  );
}

export default function FeedbackCard({ feedback, questionNumber }) {
  const [expanded, setExpanded] = useState(false);
  const [showSample, setShowSample] = useState(false);

  if (!feedback) return null;

  const { score, strengths, weaknesses, feedback: feedbackText, sampleAnswer } = feedback;

  return (
    <div className="mt-3 rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white/80 dark:bg-slate-800/60 backdrop-blur-sm overflow-hidden shadow-sm">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Q{questionNumber} Feedback
          </div>
          <ScoreBadge score={score} />
        </div>
        {expanded ? (
          <ChevronUp className="h-4 w-4 text-slate-400" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-400" />
        )}
      </button>

      {/* Score bar (always visible) */}
      <div className="px-4 pb-3">
        <ScoreBar score={score} />
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="px-4 pb-5 space-y-4 border-t border-slate-100 dark:border-slate-700/50 pt-4">
          {/* Feedback text */}
          <div className="flex gap-3">
            <Lightbulb className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{feedbackText}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Strengths */}
            {strengths?.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Strengths
                </h4>
                <ul className="space-y-1.5">
                  {strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Weaknesses */}
            {weaknesses?.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  Areas to Improve
                </h4>
                <ul className="space-y-1.5">
                  {weaknesses.map((w, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <XCircle className="h-4 w-4 text-rose-500 flex-shrink-0 mt-0.5" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sample Answer */}
          {sampleAnswer && (
            <div>
              <button
                onClick={() => setShowSample(!showSample)}
                className="text-sm font-medium text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 flex items-center gap-1 transition-colors"
              >
                {showSample ? 'Hide' : 'View'} Sample Answer
                {showSample ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              {showSample && (
                <div className="mt-2 p-4 rounded-xl bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800/40">
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{sampleAnswer}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
