'use client';

/**
 * app/page.tsx — Landing Page
 * Hero section, feature cards, how-it-works, and CTA.
 */

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import {
  Brain, Zap, BarChart3, MessageSquare, ArrowRight,
  CheckCircle, Star, ChevronRight, Code2, Users, Lightbulb,
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Adaptive AI Questioning',
    description: 'Our Gemini-powered interviewer adapts follow-up questions based on your answers, just like a real interviewer.',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    icon: Zap,
    title: 'Real-Time Feedback',
    description: 'Get instant scores and detailed analysis after every answer — strengths, weaknesses, and how to improve.',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    icon: BarChart3,
    title: 'Track Your Progress',
    description: 'See your improvement over time with score history charts and detailed performance metrics.',
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    icon: MessageSquare,
    title: 'Multiple Interview Types',
    description: 'Practice Technical, Behavioral, or General interviews at Beginner, Intermediate, or Advanced levels.',
    gradient: 'from-blue-400 to-cyan-500',
  },
];

const steps = [
  { number: '01', title: 'Choose Your Interview', description: 'Select the type, difficulty level, and job role you\'re targeting.' },
  { number: '02', title: 'Chat with AI', description: 'Answer adaptive questions in a realistic conversation flow.' },
  { number: '03', title: 'Get Instant Feedback', description: 'Receive scores, analysis, and sample answers after each response.' },
  { number: '04', title: 'Review & Improve', description: 'Study the comprehensive report and track your progress over time.' },
];

const interviewTypes = [
  { icon: Code2, label: 'Technical', desc: 'DSA, System Design, Coding', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { icon: Users, label: 'Behavioral', desc: 'STAR Method, Leadership', color: 'text-violet-500', bg: 'bg-violet-500/10' },
  { icon: Lightbulb, label: 'General', desc: 'Career Goals, Background', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
];

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-grid">
      <Navbar />

      {/* ─── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden px-4 py-24 sm:py-32">
        {/* Background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl animate-glow" />
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl animate-glow [animation-delay:1s]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-cyan-500/5 blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center space-y-8 animate-slideUp">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400 text-sm font-medium">
            <span className="h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
            Powered by Google Gemini AI
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Ace Every Interview
            <br />
            <span className="gradient-text gradient-animate">with AI Coaching</span>
          </h1>

          {/* Sub-headline */}
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-slate-500 dark:text-slate-400 leading-relaxed">
            Practice technical, behavioral, and general interviews with an adaptive AI interviewer.
            Get real-time scores, detailed feedback, and actionable suggestions to land your dream job.
          </p>

          {/* Interview type pills */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {interviewTypes.map(({ icon: Icon, label, desc, color, bg }) => (
              <div key={label} className={`flex items-center gap-2 px-4 py-2 rounded-xl ${bg} ${color}`}>
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{label}</span>
                <span className="text-xs opacity-70">· {desc}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href={user ? '/dashboard' : '/login'}
              className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-lg font-semibold shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 transition-all duration-300 hover:scale-105"
            >
              Start Mock Interview
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            {!user && (
              <Link
                href="/login"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
              >
                Sign in Free
              </Link>
            )}
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-6 text-sm text-slate-500 dark:text-slate-400 pt-4">
            {[
              '✅ No credit card required',
              '✅ Instant AI feedback',
              '✅ Track progress over time',
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features Section ──────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-y border-slate-200/50 dark:border-slate-700/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Our AI-powered platform gives you a realistic interview experience with detailed coaching.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description, gradient }) => (
              <div
                key={title}
                className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/60 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─────────────────────────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400">
              Get interview-ready in 4 simple steps.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ number, title, description }) => (
              <div key={number} className="relative text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/30 dark:to-indigo-900/30 mb-4">
                  <span className="text-2xl font-black text-violet-600 dark:text-violet-400">{number}</span>
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 p-10 text-center shadow-2xl shadow-violet-500/30">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Ace Your Next Interview?
          </h2>
          <p className="text-violet-200 text-lg mb-8">
            Join thousands of candidates who improved their interview skills with InterviewAI.
          </p>
          <Link
            href={user ? '/dashboard' : '/login'}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-violet-700 text-lg font-bold hover:bg-violet-50 transition-all duration-200 shadow-xl hover:scale-105"
          >
            Get Started — It&apos;s Free
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-200/50 dark:border-slate-700/30 text-center">
        <p className="text-sm text-slate-400 dark:text-slate-500">
          © 2024 InterviewAI · Built for Internee.pk · Powered by Google Gemini
        </p>
      </footer>
    </div>
  );
}
