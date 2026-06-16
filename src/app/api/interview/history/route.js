/**
 * app/api/interview/history/route.js
 * GET /api/interview/history
 * Fetches the interview history for the authenticated user from Firestore.
 * Also handles POST /api/interview/history to save a completed interview.
 *
 * POST /api/interview/summary
 * Generates the overall interview summary using Gemini AI.
 */

import { getUserInterviews, saveInterview } from '@/lib/firebase';
import { buildSummaryPrompt } from '@/lib/prompts';
import { generateJSON } from '@/lib/gemini';

/**
 * GET /api/interview/history
 * Headers: x-user-id: <firebase uid>
 */
export async function GET(request) {
  try {
    const uid = request.headers.get('x-user-id');
    if (!uid) {
      return Response.json({ error: 'Unauthorized: missing x-user-id header' }, { status: 401 });
    }

    const interviews = await getUserInterviews(uid);
    return Response.json({ interviews });
  } catch (error) {
    console.error('[GET /api/interview/history]', error);
    return Response.json({ error: 'Failed to fetch interview history.' }, { status: 500 });
  }
}

/**
 * POST /api/interview/history
 * Body: { uid, type, level, role, qa: [{question, answer, score, feedback}] }
 * Generates summary and saves the interview to Firestore.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { uid, type, level, role, qa } = body;

    if (!uid || !qa || !Array.isArray(qa)) {
      return Response.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    // Generate overall summary using Gemini
    const prompt = buildSummaryPrompt({ type, level, role, qa });
    const summary = await generateJSON(prompt);

    // Persist to Firestore
    const interviewData = {
      type,
      level,
      role: role || '',
      questions: qa,
      overallScore: summary.overallScore || 0,
      strengths: summary.strengths || [],
      weaknesses: summary.weaknesses || [],
      suggestions: summary.suggestions || [],
      summary: summary.summary || '',
    };

    const interviewId = await saveInterview(uid, interviewData);

    return Response.json({ interviewId, summary });
  } catch (error) {
    console.error('[POST /api/interview/history]', error);
    return Response.json({ error: 'Failed to save interview.' }, { status: 500 });
  }
}
