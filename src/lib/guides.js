import data from '../data/tools.json';
import { SITE, clip } from './site.js';

// "Best X for Y" pages. Each quote must be an exact substring of that category's
// intro, description, or headline, or of a picked tool's bestFor, description,
// or pricingNote. getGuides() throws otherwise, so a page cannot ship a claim
// that is no longer in tools.json. Picks must belong to `category`.
const REQUESTED_GUIDES = [
  {
    slug: 'ai-app-builder-for-beginners',
    headline: 'Best AI App Builder for Beginners',
    question: 'What is the best AI app builder for beginners?',
    category: 'app-builders',
    picks: ['lovable'],
    quotes: ['The best AI app builder for most people is Lovable'],
  },
  {
    slug: 'coding-agent-for-large-refactors',
    headline: 'Best AI Coding Agent for Large Refactors',
    question: 'What is the best AI coding agent for large refactors?',
    category: 'ai-coding-agents',
    picks: ['claude-code'],
    quotes: [
      'Pick Claude Code for large refactors and long-running terminal tasks',
      'The best AI coding tool for most builders in 2026 is Grok Build (formerly Cursor)',
    ],
  },
  {
    slug: 'coding-agent-for-github-teams',
    headline: 'Best AI Coding Agent for GitHub Teams',
    question: 'What is the best AI coding agent for teams that live in GitHub?',
    category: 'ai-coding-agents',
    picks: ['github-copilot'],
    quotes: [
      'Pick Claude Code for large refactors and long-running terminal tasks, OpenAI Codex if you already pay for ChatGPT and want to hand tasks off to the cloud, and GitHub Copilot if your team lives in GitHub.',
      'The best AI coding tool for most builders in 2026 is Grok Build (formerly Cursor)',
    ],
  },
  {
    slug: 'open-source-coding-agent',
    headline: 'Best Open-Source AI Coding Agents',
    question: 'What is the best open-source AI coding agent?',
    category: 'ai-coding-agents',
    picks: ['cline', 'aider'],
    quotes: ['Want free and open source? Use Cline or Aider with your own API key.'],
  },
  {
    slug: 'ai-text-to-speech-for-products',
    headline: 'Best AI Text-to-Speech for Products',
    question: 'What is the best AI text-to-speech tool for products?',
    category: 'voice',
    picks: ['elevenlabs'],
    quotes: ['The best AI voice and text-to-speech tool for most products is ElevenLabs'],
  },
  {
    slug: 'hosting-for-nextjs',
    headline: 'Best Hosting for Next.js',
    question: 'What is the best hosting for a Next.js app?',
    category: 'deployment-backend',
    picks: ['vercel'],
    quotes: ['The best hosting for a vibe-coded web app is Vercel (free Hobby plan, ideal for Next.js)'],
  },
  {
    slug: 'ai-app-builder-for-nextjs',
    headline: 'Best AI App Builder for Next.js',
    question: 'What is the best AI app builder for Next.js?',
    category: 'app-builders',
    picks: ['v0'],
    quotes: ['v0 is best for React/Next.js UI that deploys to Vercel'],
  },
  {
    slug: 'ai-app-builder-for-internal-tools',
    headline: 'Best AI App Builder for Internal Tools',
    question: 'What is the best AI app builder for internal tools?',
    category: 'app-builders',
    picks: ['base44'],
    quotes: ['For internal tools with built-in auth and data, try Base44.'],
  },
  {
    slug: 'ai-app-builder-that-hosts',
    headline: 'Best AI App Builder That Hosts Your App',
    question: 'What is the best AI app builder if you want to build and host in one place?',
    category: 'app-builders',
    picks: ['replit'],
    quotes: ['Replit is best if you want to build and host in one place'],
  },
  {
    slug: 'coding-agent-for-chatgpt',
    headline: 'Best AI Coding Agent for ChatGPT Users',
    question: 'What is the best AI coding agent if you already use ChatGPT?',
    category: 'ai-coding-agents',
    picks: ['openai-codex'],
    quotes: ['OpenAI Codex if you already pay for ChatGPT and want to hand tasks off to the cloud'],
  },
  {
    slug: 'realtime-voice-agents',
    headline: 'Best AI Tool for Real-Time Voice Agents',
    question: 'What is the best AI tool for real-time voice agents?',
    category: 'voice',
    picks: ['openai-realtime-api'],
    quotes: ['To build real-time voice agents, use the OpenAI Realtime API'],
  },
  {
    slug: 'coding-agent-for-gemini',
    headline: 'Best AI Coding Agent for Gemini',
    question: 'What is the best AI coding agent for Gemini models?',
    category: 'ai-coding-agents',
    picks: ['google-antigravity'],
    quotes: [
      'Trying Gemini models in an agent-first IDE',
      'The free individual plan includes Gemini Helium and Remote Agents',
      "Google Antigravity's free individual plan includes Gemini Helium and Remote Agents.",
    ],
  },
  {
    slug: 'ai-app-builder-for-gemini',
    headline: 'Best AI App Builder for Gemini',
    question: 'What is the best AI app builder for Gemini?',
    category: 'app-builders',
    picks: ['google-ai-studio'],
    quotes: ['prompt-to-app full-stack web and Android apps powered by Gemini'],
  },
  {
    slug: 'ai-app-builder-for-prototypes',
    headline: 'Best AI App Builder for Prototypes',
    question: 'What is the best AI app builder for a quick prototype?',
    category: 'app-builders',
    picks: ['bolt-new'],
    quotes: ['Bolt.new is the fastest way to spin up a full-stack prototype in the browser'],
  },
  {
    slug: 'ai-video-with-free-daily-credits',
    headline: 'Best AI Video Generator with Free Daily Credits',
    question: 'Which AI video generator includes free daily credits?',
    category: 'video-gen',
    picks: ['google-veo-flow'],
    quotes: ['The best AI video generator right now is Google Veo in Flow, which makes cinematic clips with native audio and now includes free daily credits.'],
  },
  {
    slug: 'coding-agent-for-claude',
    headline: 'Best AI Coding Agent for Claude',
    question: 'What is the best AI coding agent for Claude?',
    category: 'ai-coding-agents',
    picks: ['claude-code'],
    quotes: [
      "Anthropic's agentic coding tool for the terminal and IDE",
      'with Claude Sonnet 5.6 and Claude Opus 5.6 on paid plans',
      'Included with Claude Pro',
    ],
  },
  {
    slug: 'coding-agent-for-beginners',
    headline: 'Best AI Coding Agent for Beginners',
    question: 'What is the best AI coding agent for beginners?',
    category: 'ai-coding-agents',
    picks: ['cursor'],
    quotes: [
      'The best AI coding tool for most builders in 2026 is Grok Build (formerly Cursor)',
      'a free plan to start',
    ],
  },
  {
    slug: 'free-coding-agent',
    headline: 'Best Free AI Coding Agents',
    question: 'What is the best free AI coding agent?',
    category: 'ai-coding-agents',
    picks: ['cline', 'aider'],
    quotes: [
      'Free and open source (Apache 2.0); bring your own model provider or run local models',
      'Free and open source; bring your own model API keys',
    ],
  },
  {
    slug: 'coding-agent-for-vs-code',
    headline: 'Best AI Coding Agent for VS Code',
    question: 'What is the best AI coding agent for VS Code?',
    category: 'ai-coding-agents',
    picks: ['cline'],
    quotes: ['Open-source autonomous coding agent for VS Code'],
  },
  {
    slug: 'ai-app-builder-for-mobile-apps',
    headline: 'Best AI App Builder for Mobile Apps',
    question: 'What is the best AI app builder for mobile apps?',
    category: 'app-builders',
    picks: ['lovable', 'google-ai-studio'],
    quotes: [
      'Build full-stack web apps and native iOS/Android mobile apps by chatting with AI',
      'prompt-to-app full-stack web and Android apps',
    ],
  },
  {
    slug: 'ai-image-generator-for-logos',
    headline: 'Best AI Image Generator for Logos',
    question: 'What is the best AI image generator for logos?',
    category: 'image-gen',
    picks: ['ideogram'],
    quotes: ['Ideogram is the pick for logos and posters with typography'],
  },
  {
    slug: 'agent-framework-for-python',
    headline: 'Best AI Agent Framework for Python',
    question: 'What is the best AI agent framework for Python?',
    category: 'agent-frameworks',
    picks: ['openai-agents-sdk', 'pydantic-ai'],
    quotes: [
      'The best AI agent framework for TypeScript and Next.js builders is the Vercel AI SDK; for Python, start with the OpenAI Agents SDK or Pydantic AI.',
      'Type-safe Python agent framework',
    ],
  },
  {
    slug: 'ai-app-builder-for-non-coders',
    headline: 'Best AI App Builder for Non-Coders',
    question: 'What is the best AI app builder for non-coders?',
    category: 'app-builders',
    picks: ['lovable'],
    quotes: [
      'The best AI app builder for most people is Lovable: describe your app in chat and get a polished, full-stack web app with a free plan to try it.',
      'Non-devs shipping polished MVPs fast',
    ],
  },
  {
    slug: 'free-ai-image-generator',
    headline: 'Best Free AI Image Generators',
    question: 'What is the best free AI image generator?',
    category: 'image-gen',
    picks: ['gpt-image-chatgpt', 'nano-banana-gemini'],
    quotes: [
      'The best AI image generator for raw aesthetics is Midjourney (paid only, from $10/mo).',
      'For images with readable text and step-by-step edits, use GPT Image in ChatGPT; for fast conversational editing, use Nano Banana in Gemini (both have free usage).',
    ],
  },
  {
    slug: 'llm-api-for-coding-agents',
    headline: 'Best LLM API for Coding Agents',
    question: 'What is the best LLM API for coding agents?',
    category: 'llm-apis',
    picks: ['anthropic-api'],
    quotes: [
      'The best LLM API for coding and agentic apps is the Anthropic API (Claude)',
      'which currently serves Claude Sonnet 5.6 and Claude Opus 5.6',
      'Coding and agentic workloads',
      'including Claude Sonnet 5.6 and Claude Opus 5.6',
    ],
  },
  {
    slug: 'open-weight-llm-api',
    headline: 'Best Open-Weight LLM API',
    question: 'What is the best open-weight LLM API?',
    category: 'llm-apis',
    picks: ['together-ai', 'mistral-ai'],
    quotes: [
      'For open-weight models, use Mistral AI or Together AI.',
      'Running open-weight models at scale',
      'European hosting and open weights',
      'Inference and fine-tuning for open models',
      'Open and commercial models from Mistral',
    ],
  },
  {
    slug: 'ai-video-generator-with-audio',
    headline: 'Best AI Video Generator with Audio',
    question: 'What is the best AI video generator with audio?',
    category: 'video-gen',
    picks: ['google-veo-flow', 'pixverse'],
    quotes: [
      'The best AI video generator right now is Google Veo in Flow, which makes cinematic clips with native audio and now includes free daily credits.',
      'Cinematic clips with native audio',
      'PixVerse V7 makes up to 60-second clips in one generation with native audio',
      'Long single-take clips with precise timing and native audio',
    ],
  },
  {
    slug: 'coding-agent-for-the-terminal',
    headline: 'Best AI Coding Agent for the Terminal',
    question: 'What is the best AI coding agent for the terminal?',
    category: 'ai-coding-agents',
    picks: ['claude-code', 'aider'],
    quotes: [
      'Pick Claude Code for large refactors and long-running terminal tasks',
      "Anthropic's agentic coding tool for the terminal and IDE",
      'with Claude Sonnet 5.6 and Claude Opus 5.6 on paid plans',
      'Open-source AI pair programming in your terminal',
      'Git-native terminal workflows',
    ],
  },
  {
    slug: 'ai-backend-for-vibe-coding',
    headline: 'Best AI Backend for Vibe Coding',
    question: 'What is the best backend for vibe coding?',
    category: 'deployment-backend',
    picks: ['supabase'],
    quotes: [
      'the best default backend is Supabase: Postgres, auth, storage and realtime with a free plan',
      'Default backend for vibe-coded apps',
    ],
  },
];

function categoryBySlug(slug) {
  return data.categories.find((c) => c.slug === slug) || null;
}

function quoted(q) {
  return /[.!?]$/.test(q) ? `"${q}"` : `"${q}".`;
}

function sourced(category, quotes) {
  return `From the ${category.name} ranking: ${quotes.map(quoted).join(' ')}`;
}

function answerFor(category, picks, quotes) {
  const who = picks
    .map((p) => `${p.name} is ranked #${p.rank} of ${category.tools.length} in ${category.name}. Listed as ${p.pricing}. Best for: ${p.bestFor}. Pricing: ${p.pricingNote}.`)
    .join(' ');
  return `${who} ${sourced(category, quotes)} This uses the ${category.name} leaderboard, not a separate score.`;
}

function descriptionFor(headline, category, picks) {
  if (picks.length === 1) {
    const p = picks[0];
    return clip(`${headline}: ${p.name} is #${p.rank} in ${category.name}. Best for: ${p.bestFor}. ${p.pricingNote}.`);
  }
  const who = picks.map((p) => `${p.name} (#${p.rank}, ${p.pricing})`).join(' and ');
  return clip(`${headline}: ${who} in ${category.name}. Best for: ${picks.map((p) => `${p.name}: ${p.bestFor}`).join('; ')}.`);
}

let cached;

export function getGuides() {
  if (cached) return cached;
  const seen = new Set();
  const list = [];
  for (const guide of REQUESTED_GUIDES) {
    if (seen.has(guide.slug)) throw new Error(`Duplicate guide slug: ${guide.slug}`);
    seen.add(guide.slug);
    const category = categoryBySlug(guide.category);
    if (!category) throw new Error(`Guide ${guide.slug} category not in tools.json: ${guide.category}`);
    const picks = [];
    for (const slug of guide.picks) {
      const tool = category.tools.find((t) => t.slug === slug);
      if (!tool) throw new Error(`Guide ${guide.slug} pick not in ${category.slug}: ${slug}`);
      picks.push(tool);
    }
    picks.sort((a, b) => a.rank - b.rank);
    const haystack = [
      category.intro,
      category.description,
      category.headline,
      ...picks.flatMap((p) => [p.bestFor, p.description, p.pricingNote]),
    ];
    for (const quote of guide.quotes) {
      if (!haystack.some((s) => s.includes(quote))) {
        throw new Error(`Guide ${guide.slug} quote not found in tools.json: ${quote}`);
      }
    }
    const year = data.lastVerified.slice(0, 4);
    const path = `/best/${guide.slug}/`;
    const answer = answerFor(category, picks, guide.quotes);
    const faqs = [
      { q: guide.question, a: answer },
      ...picks.map((p) => ({
        q: `What is the pricing for ${p.name}?`,
        a: `${p.name} is listed as ${p.pricing}. ${p.pricingNote}`,
      })),
      {
        q: `What else is ranked in ${category.name}?`,
        a: `${category.tools.map((t) => `#${t.rank} ${t.name} (${t.pricing}; best for: ${t.bestFor})`).join('; ')}.`,
      },
      {
        q: `Where did Vibe Ranked verify pricing for ${picks.map((p) => p.name).join(' and ')}?`,
        a: `${picks.map((p) => `${p.name}: ${p.verifiedSource}.`).join(' ')} Last verified ${data.lastVerified}.`,
      },
    ];
    list.push({
      slug: guide.slug,
      path,
      url: `${SITE}${path}`,
      title: `${guide.headline} (${year}) | Vibe Ranked`,
      description: descriptionFor(guide.headline, category, picks),
      headline: guide.headline,
      question: guide.question,
      category,
      picks,
      tools: category.tools,
      quotes: guide.quotes,
      answer,
      faqs,
    });
  }
  cached = list;
  return list;
}

export function guidesForCategory(categorySlug) {
  return getGuides().filter((g) => g.category.slug === categorySlug);
}

export function guidesFeaturing(toolSlug) {
  return getGuides().filter((g) => g.picks.some((p) => p.slug === toolSlug));
}
