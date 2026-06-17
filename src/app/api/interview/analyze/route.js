/**
 * app/api/interview/analyze/route.js
 * POST /api/interview/analyze
 * Scores and analyzes a candidate's answer using Gemini AI.
 * Returns structured JSON: score, strengths, weaknesses, feedback, sampleAnswer.
 */

import { buildAnalyzePrompt } from '@/lib/prompts';
import { generateJSON } from '@/lib/gemini';

export async function POST(request) {
  try {
    const body = await request.json();
    const { question, answer, role, level } = body;

    if (!question || !answer) {
      return Response.json(
        { error: 'Missing required fields: question and answer' },
        { status: 400 }
      );
    }

    // Reject empty / too-short answers before calling the AI
    if (answer.trim().length < 5) {
      return Response.json({
        score: 0,
        strengths: [],
        weaknesses: ['Answer was too short or empty'],
        feedback: 'Please provide a more complete answer to get meaningful feedback.',
        sampleAnswer: '',
      });
    }

    const prompt = buildAnalyzePrompt({ question, answer, role: role || '', level: level || 'intermediate' });
    const analysis = await generateJSON(prompt);

    // Validate shape of response
    if (typeof analysis.score !== 'number') analysis.score = 50;
    if (!Array.isArray(analysis.strengths)) analysis.strengths = [];
    if (!Array.isArray(analysis.weaknesses)) analysis.weaknesses = [];
    if (typeof analysis.feedback !== 'string') analysis.feedback = '';
    if (typeof analysis.sampleAnswer !== 'string') analysis.sampleAnswer = '';

    return Response.json(analysis);
  } catch (error) {
    console.error('[/api/interview/analyze]', error);
    return Response.json(
      { error: error.message || 'Failed to analyze answer. Please try again.' },
      { status: 500 }
    );
  }
}
