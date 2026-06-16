/**
 * lib/prompts.js
 * Centralized AI prompt templates for the Mock Interviewer.
 * All prompts follow a consistent structure to yield predictable responses.
 */

/**
 * Builds the prompt to kick off a new interview with the first question.
 * @param {string} type - "technical" | "behavioral" | "general"
 * @param {string} level - "beginner" | "intermediate" | "advanced"
 * @param {string} role - e.g. "Full-Stack Developer"
 * @returns {string}
 */
export function buildStartPrompt(type, level, role) {
  const roleText = role ? `applying for the position of ${role}` : "applying for a software role";
  return `You are a professional interviewer at a top technology company.

Start a ${type} interview for a ${level}-level candidate ${roleText}.

Instructions:
- Ask the very first interview question only.
- For "technical" interviews: ask a relevant technical/coding concept question.
- For "behavioral" interviews: use the STAR method and ask about past experiences.
- For "general" interviews: ask about background, motivation, or career goals.
- Keep the question concise (1-3 sentences), professional, and appropriate for a ${level} level.
- Do NOT include any preamble, greeting, or explanation. Return ONLY the question text.`;
}

/**
 * Builds the prompt to generate the next adaptive follow-up question.
 * @param {object} params
 * @param {string} params.prevQuestion - The previous question asked
 * @param {string} params.answer - The candidate's answer
 * @param {number} params.questionCount - Current question number (1-indexed)
 * @param {string} params.type - Interview type
 * @param {string} params.level - Interview level
 * @param {string} params.role - Job role
 * @returns {string}
 */
export function buildNextQuestionPrompt({ prevQuestion, answer, questionCount, type, level, role }) {
  const roleText = role ? `for the position of ${role}` : "for a software role";
  const maxQuestions = 7;

  return `You are a professional interviewer conducting a ${type} interview (${level} level) ${roleText}.

Interview progress: Question ${questionCount} of ${maxQuestions} has been answered.

Previous question:
"${prevQuestion}"

Candidate's answer:
"${answer}"

Instructions:
${questionCount >= maxQuestions
    ? `- The interview is now COMPLETE. Return exactly the string: INTERVIEW_COMPLETE`
    : `- Based on the candidate's answer, ask the next follow-up question.
- Be adaptive: if the answer was strong, dig deeper; if weak, explore a related easier topic.
- Keep the flow natural, like a real interview conversation.
- Do NOT repeat or rephrase the previous question.
- Do NOT include any preamble or explanation. Return ONLY the next question text.`
  }`;
}

/**
 * Builds the prompt to analyze and score a candidate's answer.
 * @param {object} params
 * @param {string} params.question - The interview question
 * @param {string} params.answer - The candidate's answer
 * @param {string} params.role - Job role
 * @param {string} params.level - Interview level
 * @returns {string}
 */
export function buildAnalyzePrompt({ question, answer, role, level }) {
  const roleText = role || "a software position";
  return `You are an expert interview coach and hiring manager.

Evaluate the following candidate response for a ${level}-level ${roleText} interview.

Question: "${question}"

Candidate's Answer: "${answer}"

Analyze the response and return a JSON object with EXACTLY this structure (no markdown, no explanation, just valid JSON):
{
  "score": <integer 0-100>,
  "strengths": [<string>, <string>],
  "weaknesses": [<string>, <string>],
  "feedback": "<2-4 sentence detailed feedback>",
  "sampleAnswer": "<a concise ideal answer, 3-5 sentences>"
}

Scoring guide:
- 0-40: Incomplete, off-topic, or very weak answer
- 41-60: Partial answer, some relevant points
- 61-80: Good answer with minor gaps
- 81-100: Strong, comprehensive, well-structured answer`;
}

/**
 * Builds the prompt to generate the overall interview summary report.
 * @param {object} params
 * @param {string} params.type - Interview type
 * @param {string} params.level - Interview level
 * @param {string} params.role - Job role
 * @param {Array}  params.qa - Array of { question, answer, score } objects
 * @returns {string}
 */
export function buildSummaryPrompt({ type, level, role, qa }) {
  const qaSummary = qa.map((item, i) =>
    `Q${i + 1}: ${item.question}\nA: ${item.answer}\nScore: ${item.score}/100`
  ).join("\n\n");

  return `You are an expert interview coach. Generate a comprehensive interview summary report.

Interview details:
- Type: ${type}
- Level: ${level}
- Role: ${role || "Software Professional"}

Questions and answers:
${qaSummary}

Return a JSON object with EXACTLY this structure (no markdown, no explanation):
{
  "overallScore": <integer 0-100, weighted average>,
  "strengths": [<string>, <string>, <string>],
  "weaknesses": [<string>, <string>, <string>],
  "suggestions": [<string>, <string>, <string>],
  "summary": "<3-5 sentence overall performance summary>"
}`;
}
