/**
 * app/api/interview/next/route.js
 * POST /api/interview/next
 * Given the previous Q&A, returns the next adaptive question or INTERVIEW_COMPLETE.
 */

import { buildNextQuestionPrompt } from '@/lib/prompts';
import { generateContent } from '@/lib/gemini';

export async function POST(request) {
  try {
    const body = await request.json();
    const { prevQuestion, answer, questionCount, type, level, role } = body;

    if (!prevQuestion || !answer || !questionCount) {
      return Response.json(
        { error: 'Missing required fields: prevQuestion, answer, questionCount' },
        { status: 400 }
      );
    }

    const prompt = buildNextQuestionPrompt({ prevQuestion, answer, questionCount, type, level, role });
    const result = await generateContent(prompt);
    const trimmed = result.trim();

    // Check if the interview is complete
    if (trimmed === 'INTERVIEW_COMPLETE') {
      return Response.json({ complete: true });
    }

    return Response.json({ question: trimmed, complete: false });
  } catch (error) {
    console.error('[/api/interview/next]', error);
    return Response.json(
      { error: error.message || 'Failed to generate next question. Please try again.' },
      { status: 500 }
    );
  }
}
