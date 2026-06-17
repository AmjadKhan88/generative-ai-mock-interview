/**
 * app/api/interview/start/route.js
 * POST /api/interview/start
 * Starts a new interview session and returns the first AI question.
 */

import { buildStartPrompt } from '@/lib/prompts';
import { generateContent } from '@/lib/gemini';

export async function POST(request) {
  try {
    const body = await request.json();
    const { type, level, role } = body;

    if (!type || !level) {
      return Response.json(
        { error: 'Missing required fields: type and level' },
        { status: 400 }
      );
    }

    const prompt = buildStartPrompt(type, level, role);
    const question = await generateContent(prompt);

    return Response.json({ question: question.trim() });
  } catch (error) {
    console.error('[/api/interview/start]', error);
    return Response.json(
      { error: error.message || 'Failed to generate first question. Please try again.' },
      { status: 500 }
    );
  }
}
