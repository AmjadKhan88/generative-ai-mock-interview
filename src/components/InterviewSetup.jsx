'use client';

/**
 * components/InterviewSetup.jsx
 * Multi-step setup form: Interview Type → Difficulty Level → Job Role → Start
 */

import { useState } from 'react';
import { Code2, Users, MessageSquare, Zap, Target, Trophy, ChevronRight, Play } from 'lucide-react';

const INTERVIEW_TYPES = [
  {
    id: 'technical',
    label: 'Technical',
    description: 'Data structures, algorithms, system design & coding concepts',
    icon: Code2,
    gradient: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
  },
  {
    id: 'behavioral',
    label: 'Behavioral',
    description: 'Leadership, teamwork, conflict resolution & past experiences',
    icon: Users,
    gradient: 'from-violet-500 to-purple-500',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/30',
  },
  {
    id: 'general',
    label: 'General',
    description: 'Background, motivation, career goals & industry knowledge',
    icon: MessageSquare,
    gradient: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
  },
];

const DIFFICULTY_LEVELS = [
  {
    id: 'beginner',
    label: 'Beginner',
    description: '0–2 years experience. Foundational concepts.',
    icon: Zap,
    gradient: 'from-green-400 to-emerald-500',
    bg: 'bg-green-500/10',
    border: 'border-green-500/30',
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    description: '2–5 years experience. Practical application.',
    icon: Target,
    gradient: 'from-amber-400 to-orange-500',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    description: '5+ years experience. Architecture & leadership.',
    icon: Trophy,
    gradient: 'from-rose-500 to-pink-500',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/30',
  },
];

const SUGGESTED_ROLES = [
  'Full-Stack Developer', 'Frontend Developer', 'Backend Developer',
  'Data Scientist', 'Machine Learning Engineer', 'DevOps Engineer',
  'Product Manager', 'UX Designer', 'Mobile Developer',
];

export default function InterviewSetup({ onStart }) {
  const [step, setStep] = useState(1); // 1: type, 2: level, 3: role
  const [interviewType, setInterviewType] = useState('');
  const [level, setLevel] = useState('');
  const [role, setRole] = useState('');

  const handleStart = () => {
    onStart({ type: interviewType, level, role });
  };

  const SelectionCard = ({ item, selected, onSelect }) => {
    const Icon = item.icon;
    return (
      <button
        onClick={() => onSelect(item.id)}
        className={`group relative w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 ${
          selected === item.id
            ? `${item.bg} ${item.border} ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 ring-violet-500/50 scale-[1.02]`
            : 'border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/50 hover:border-slate-300 dark:hover:border-slate-600 hover:scale-[1.01]'
        }`}
      >
        <div className="flex items-start gap-4">
          <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} shadow-lg`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">{item.label}</h3>
              {selected === item.id && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 font-medium">
                  Selected
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress steps */}
      <div className="flex items-center justify-center mb-10">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300 ${
                s < step
                  ? 'bg-violet-600 text-white'
                  : s === step
                  ? 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white ring-4 ring-violet-500/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
              }`}
            >
              {s < step ? '✓' : s}
            </div>
            {s < 3 && (
              <div className={`h-0.5 w-20 mx-2 transition-all duration-500 ${s < step ? 'bg-violet-600' : 'bg-slate-200 dark:bg-slate-700'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Interview Type */}
      {step === 1 && (
        <div className="space-y-4 animate-fadeIn">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Choose Interview Type</h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Select the type of interview you want to practice</p>
          </div>
          <div className="space-y-3">
            {INTERVIEW_TYPES.map((item) => (
              <SelectionCard key={item.id} item={item} selected={interviewType} onSelect={setInterviewType} />
            ))}
          </div>
          <button
            onClick={() => setStep(2)}
            disabled={!interviewType}
            className="mt-6 w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 hover:scale-[1.01]"
          >
            Continue <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Step 2: Difficulty Level */}
      {step === 2 && (
        <div className="space-y-4 animate-fadeIn">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Select Difficulty Level</h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Choose a level that matches your experience</p>
          </div>
          <div className="space-y-3">
            {DIFFICULTY_LEVELS.map((item) => (
              <SelectionCard key={item.id} item={item} selected={level} onSelect={setLevel} />
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3.5 px-6 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!level}
              className="flex-[2] flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold shadow-lg shadow-violet-500/25 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 hover:scale-[1.01]"
            >
              Continue <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Job Role */}
      {step === 3 && (
        <div className="space-y-4 animate-fadeIn">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Enter Job Role</h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Optional — helps tailor the questions to your specific role</p>
          </div>
          <div className="space-y-4">
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Full-Stack Developer"
              className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-violet-500 dark:focus:border-violet-500 transition-colors text-base"
            />
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Suggested roles:</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_ROLES.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
                      role === r
                        ? 'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 font-medium'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(2)}
              className="flex-1 py-3.5 px-6 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
            >
              Back
            </button>
            <button
              onClick={handleStart}
              className="flex-[2] flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all duration-200 hover:scale-[1.01]"
            >
              <Play className="h-5 w-5" />
              Start Interview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
