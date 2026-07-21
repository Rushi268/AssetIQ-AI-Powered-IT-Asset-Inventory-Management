// controllers/aiController.js
// Generates a written system report by sending the same dashboard
// numbers (from analyticsController.buildSummary) to a free LLM API.
//
// Uses Groq (https://console.groq.com) because it has a genuinely free
// tier and is OpenAI-compatible, so the request shape is simple.
// This is entirely optional - if GROQ_API_KEY isn't set, this endpoint
// just responds with a friendly "not configured" message instead of
// crashing, so the rest of the app works fine without it.

const { buildSummary } = require('./analyticsController');

const buildPrompt = (summary) => `
You are an IT asset management analyst. Based on the data below, write a
clear, well-structured report for an IT manager. Use these exact section
headings: Asset Overview, Allocation Trends, Maintenance Health,
Warranty & Lifecycle Risk, Recommendations. Keep each section short
(2-4 sentences). Do not invent numbers that aren't in the data.

Data:
${JSON.stringify(summary, null, 2)}
`;

// @route  POST /api/ai/report
// @access Private/Admin
const generateReport = async (req, res) => {
  try {
    if (!process.env.GROQ_API_KEY) {
      return res.status(503).json({
        message: 'AI report generation is not configured. Add GROQ_API_KEY to your .env to enable this feature.',
      });
    }

    const summary = await buildSummary();
    const prompt = buildPrompt(summary);

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: 'You write clear, concise IT asset management reports.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.4,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(502).json({ message: 'The AI service request failed', details: errorText });
    }

    const data = await response.json();
    const report = data.choices?.[0]?.message?.content || 'No report was generated.';

    res.status(200).json({ report });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generateReport };
