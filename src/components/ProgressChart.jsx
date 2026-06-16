'use client';

/**
 * components/ProgressChart.jsx
 * Recharts line chart displaying score history across past interviews.
 */

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 shadow-xl">
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{label}</p>
      <p className="text-lg font-bold text-violet-600 dark:text-violet-400">
        {payload[0].value}<span className="text-xs font-normal text-slate-500 dark:text-slate-400 ml-0.5">/100</span>
      </p>
    </div>
  );
}

export default function ProgressChart({ interviews }) {
  if (!interviews || interviews.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-slate-400 dark:text-slate-500 text-sm">
        No interview data yet. Complete an interview to see your progress!
      </div>
    );
  }

  // Build chart data (oldest first), max last 10 interviews
  const data = [...interviews]
    .reverse()
    .slice(-10)
    .map((iv, index) => ({
      name: `#${index + 1}`,
      score: iv.overallScore || 0,
      type: iv.type,
      date: iv.date?.toDate?.()?.toLocaleDateString?.() || '',
    }));

  const avgScore = Math.round(data.reduce((sum, d) => sum + d.score, 0) / data.length);

  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
          <defs>
            <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(148,163,184,0.15)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            y={avgScore}
            stroke="#a78bfa"
            strokeDasharray="4 4"
            label={{ value: `Avg: ${avgScore}`, position: 'right', fontSize: 11, fill: '#a78bfa' }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="url(#scoreGradient)"
            strokeWidth={2.5}
            dot={{ fill: '#7c3aed', strokeWidth: 2, r: 4, stroke: '#fff' }}
            activeDot={{ r: 6, fill: '#7c3aed', stroke: '#fff', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
