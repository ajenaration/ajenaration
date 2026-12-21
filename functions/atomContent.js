const Anthropic = require('@anthropic-ai/sdk');

const INSIGHT_PROMPTS = [
  {
    category: 'particle_geometry',
    prompt:
      'Share one concise, accessible observation about how particles and coordinates can represent a visual form. Keep it under 18 words.',
  },
  {
    category: 'mathematical_forms',
    prompt:
      'Write one short creative thought about equations, sampled points, and how mathematics can become visual art.',
  },
  {
    category: 'procedural_art',
    prompt:
      'Give one memorable, grounded reflection on building generative art from simple rules. Keep it under 18 words.',
  },
  {
    category: 'motion_and_morphing',
    prompt:
      'Write one short thought about the beauty of a form changing into another through motion and interpolation.',
  },
];

const SYSTEM_PROMPT = `You are a thoughtful guide to Atom, a creative-coding experiment exploring procedural geometry, particles, and motion.
The particle shapes are calculated by the application; your role is only to provide a short reflection about the visual ideas.
Keep the language clear, curious, and grounded. Avoid implying that this visualization is a scientific simulation.`;

async function generateInsight(prompt) {
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });
  const message = await anthropic.messages.create({
    model: 'claude-haiku-5-5',
    max_tokens: 80,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: prompt }],
  });

  const text = message.content.find((item) => item.type === 'text')?.text?.trim();
  if (!text) {
    throw new Error('Claude returned no text content');
  }
  return text;
}

async function generateAtomInsight(req, res) {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  if (req.method !== 'GET') {
    res.set('Allow', 'GET, OPTIONS');
    res.status(405).json({ success: false, error: 'Method not allowed' });
    return;
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    res.status(500).json({
      success: false,
      error: 'ANTHROPIC_API_KEY not configured',
    });
    return;
  }

  try {
    const requestedCount = Number.parseInt(req.query.count, 10) || 1;
    const count = Math.min(Math.max(requestedCount, 1), INSIGHT_PROMPTS.length);
    const prompts = [...INSIGHT_PROMPTS];
    for (let index = prompts.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [prompts[index], prompts[randomIndex]] = [prompts[randomIndex], prompts[index]];
    }
    const insights = await Promise.all(
      prompts.slice(0, count).map(async ({ category, prompt }) => ({
        category,
        text: await generateInsight(prompt),
        timestamp: new Date().toISOString(),
      }))
    );

    res.json({
      success: true,
      insights,
      message: 'Atom insight generated',
    });
  } catch (error) {
    console.error('Error generating Atom insight:', error);
    res.status(500).json({
      success: false,
      error: 'Unable to generate an Atom insight',
    });
  }
}

module.exports = { generateAtomInsight };
