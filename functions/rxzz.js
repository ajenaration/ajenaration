/**
 * DEXD Rxzz Generator Cloud Function
 * Generates bike culture wisdom using Anthropic Claude API
 */

const functions = require('firebase-functions');
const Anthropic = require('@anthropic-ai/sdk');

// Initialize Anthropic client with API key from environment
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Biking culture prompts
const BIKING_RXZZ_PROMPTS = [
  {
    category: 'fixed_gear_culture',
    prompt:
      'Generate one line of motivational street wisdom about fixed gear cycling that embodies resilience, urban grit, and relentless spirit. Keep it under 15 words. Sound like a streetwear brand manifesto.',
  },
  {
    category: 'urban_cycling',
    prompt:
      'Create a short, bold statement about the relentless spirit of urban cycling culture. Make it sound like something DEXD would say - built to destroy, designed to create. Under 20 words.',
  },
  {
    category: 'destruction_creation',
    prompt:
      'Write one powerful phrase about how destruction breeds creation in the context of urban cycling and street culture. Sound uncompromising and raw.',
  },
  {
    category: 'functional_aesthetic',
    prompt:
      'Express the philosophy of functional yet bold design in cycling culture - where resilience meets expression. One sentence, maximum impact.',
  },
  {
    category: 'street_energy',
    prompt:
      'Generate a statement about the energy and defiance of fixed gear riders. Make it feel like a mission statement for a streetwear brand that embodies cycling culture.',
  },
  {
    category: 'built_to_last',
    prompt:
      'Create a short powerful phrase about products designed for real-world destruction and durability. Connect it to urban cycling lifestyle. Under 12 words.',
  },
  {
    category: 'culture_anthem',
    prompt:
      'Write one line that captures the essence of fixed gear culture - the commitment, the style, the refusal to compromise. Sound like poetry for the pavement.',
  },
  {
    category: 'bold_expression',
    prompt:
      'Generate a statement about bold self-expression through cycling gear and lifestyle. Make it sound revolutionary and unapologetic.',
  },
  {
    category: 'resilience_philosophy',
    prompt:
      'Express the philosophy of building things to endure real-world destruction. How does this relate to street culture and urban cycling? One powerful sentence.',
  },
  {
    category: 'relentless_spirit',
    prompt:
      'Capture the relentless spirit of urban cycling in one memorable phrase. Sound like something DEXD would brand on a shirt.',
  },
];

const SYSTEM_PROMPT = `You are the voice of DEXD, an urban cycling streetwear brand. Your essence:
- Built to destroy, here to create
- Relentless spirit of urban cycling culture
- Products designed for resilience, functionality, and bold expression
- Built to endure real-world destruction
- Uncompromising, authentic, street-rooted

Generate short, powerful statements that embody this philosophy. Be raw, direct, and unforgettable.`;

/**
 * Generate a single rxzz statement
 */
async function generateSingleRxzz(prompt, temperature = 0.8) {
  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 150,
      temperature: temperature,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    return message.content[0].text.trim();
  } catch (error) {
    console.error('Error generating rxzz:', error);
    throw error;
  }
}

/**
 * Generate a collection of rxzz statements
 */
async function generateRxzzCollection(count = 5, temperature = 0.85) {
  const rxzzList = [];
  const usedIndices = new Set();

  for (let i = 0; i < count; i++) {
    const available = [];
    for (let j = 0; j < BIKING_RXZZ_PROMPTS.length; j++) {
      if (!usedIndices.has(j)) {
        available.push(j);
      }
    }

    if (available.length === 0) break;

    const idx = available[Math.floor(Math.random() * available.length)];
    usedIndices.add(idx);
    const promptData = BIKING_RXZZ_PROMPTS[idx];

    const rxzzText = await generateSingleRxzz(promptData.prompt, temperature);

    rxzzList.push({
      category: promptData.category,
      rxzz: rxzzText,
      timestamp: new Date().toISOString(),
    });
  }

  return rxzzList;
}

/**
 * Cloud Function: Generate fresh rxzz
 * Called by frontend: /api/generate-rxzz?count=1
 */
exports.generateRxzz = functions.https.onRequest(async (req, res) => {
  // Enable CORS
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  try {
    const count = Math.min(parseInt(req.query.count) || 1, 10);

    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(500).json({
        success: false,
        error: 'ANTHROPIC_API_KEY not configured',
      });
    }

    const rxzzCollection = await generateRxzzCollection(count, 0.85);

    res.json({
      success: true,
      rxzz: rxzzCollection,
      message: 'Fresh DEXD rxzz generated',
    });
  } catch (error) {
    console.error('Function error:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * Cloud Function: Get pregenerated rxzz (fallback)
 * Called by frontend: /api/pregenerated-rxzz?count=1
 */
exports.preGeneratedRxzz = functions.https.onRequest(async (req, res) => {
  // Enable CORS
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  try {
    const count = Math.min(parseInt(req.query.count) || 1, 10);

    // Generate fallback rxzz
    const rxzzCollection = await generateRxzzCollection(count, 0.85);

    res.json({
      success: true,
      rxzz: rxzzCollection,
      message: 'Pre-generated DEXD rxzz',
    });
  } catch (error) {
    console.error('Function error:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});
