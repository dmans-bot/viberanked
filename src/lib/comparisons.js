import data from '../data/tools.json';
import { SITE, clip } from './site.js';

// Head-to-head pairs. Slugs must match tools.json. A pair is skipped when either tool is missing.
// Optional `slug` overrides the URL segment; the default is `${a}-vs-${b}`.
// Copy on the page is built only from tools.json fields (rank, pricing, bestFor, descriptions).
const REQUESTED_PAIRS = [
  { a: 'lovable', b: 'bolt-new' },
  { a: 'lovable', b: 'v0' },
  { a: 'bolt-new', b: 'v0' },
  { a: 'cursor', b: 'claude-code' },
  { a: 'cursor', b: 'windsurf', slug: 'cursor-vs-devin-desktop' },
  // Coding agents people compare when choosing a daily driver.
  { a: 'cursor', b: 'github-copilot' },
  { a: 'cursor', b: 'openai-codex' },
  { a: 'claude-code', b: 'github-copilot' },
  { a: 'claude-code', b: 'openai-codex' },
  { a: 'github-copilot', b: 'windsurf', slug: 'github-copilot-vs-devin-desktop' },
  // App builders: Replit is the usual "build and host" alternative to the chat-to-app tools.
  { a: 'lovable', b: 'replit' },
  { a: 'bolt-new', b: 'replit' },
  { a: 'v0', b: 'replit' },
  // Voice: product TTS vs low-latency TTS, the contrast named in the voice intro.
  { a: 'elevenlabs', b: 'cartesia' },
  // Video: the two head-to-heads people search around the top of this list.
  { a: 'runway', b: 'kling-ai' },
  { a: 'google-veo-flow', b: 'runway' },
  // Hosting: the long-running "where should this site live" query.
  { a: 'vercel', b: 'netlify' },
  // Coding agents people compare against Cursor, and the Devin rename of Windsurf.
  { a: 'cursor', b: 'google-antigravity' },
  { a: 'claude-code', b: 'windsurf', slug: 'claude-code-vs-devin-desktop' },
  // Codex and Copilot both shipped agent updates in late Oct 2026.
  { a: 'openai-codex', b: 'github-copilot' },
  // Video: Veo is #1; Kling's own description calls out Kling 4.0's 30-second clips.
  { a: 'google-veo-flow', b: 'kling-ai' },
  // Pika H3 Flex shipped 2026-10-29; Runway is the editing-suite alternative.
  { a: 'runway', b: 'pika' },
  // Voice: product TTS vs the speech-to-speech API named in the voice intro.
  { a: 'elevenlabs', b: 'openai-realtime-api' },
  // App builders: AI Studio Build mode is the Gemini prompt-to-app path.
  { a: 'lovable', b: 'google-ai-studio' },
  // Antigravity is the free Gemini IDE; Codex and Copilot are the other agents people compare it with.
  { a: 'google-antigravity', b: 'openai-codex' },
  { a: 'google-antigravity', b: 'github-copilot' },
  // v0 is the Next.js builder; AI Studio is the Gemini prompt-to-app path next to it.
  { a: 'v0', b: 'google-ai-studio' },
  // Kling's tool page and Pika H3 Flex (2026-10-29) are the video pair not yet compared.
  { a: 'kling-ai', b: 'pika' },
  // Codex vs the Devin Desktop rename of Windsurf, next to the Claude Code comparison.
  { a: 'openai-codex', b: 'windsurf', slug: 'openai-codex-vs-devin-desktop' },
  // Lovable vs Base44: polished MVPs vs internal tools with built-in auth and data.
  { a: 'lovable', b: 'base44' },
  // LLM APIs: Anthropic now lists Sonnet 5.6 / Opus 5.6; OpenAI lists GPT-6.3 Astra.
  { a: 'anthropic-api', b: 'openai-api' },
];

function locate(slug) {
  for (const category of data.categories) {
    const tool = category.tools.find((t) => t.slug === slug);
    if (tool) return { tool, category };
  }
  return null;
}

function faqs(a, b, categoryA, categoryB) {
  const same = categoryA.slug === categoryB.slug;
  const rankAnswer = same
    ? `In ${categoryA.name}, Vibe Ranked ranks ${a.name} #${a.rank} and ${b.name} #${b.rank}.`
    : `Vibe Ranked ranks ${a.name} #${a.rank} in ${categoryA.name} and ${b.name} #${b.rank} in ${categoryB.name}. Those are separate leaderboards.`;
  return [
    { q: `How does Vibe Ranked rank ${a.name} vs ${b.name}?`, a: rankAnswer },
    { q: `What is the pricing for ${a.name}?`, a: `${a.name} is listed as ${a.pricing}. ${a.pricingNote}` },
    { q: `What is the pricing for ${b.name}?`, a: `${b.name} is listed as ${b.pricing}. ${b.pricingNote}` },
    { q: `What is ${a.name}?`, a: a.description },
    { q: `What is ${b.name}?`, a: b.description },
    {
      q: `Where did Vibe Ranked verify pricing for ${a.name} and ${b.name}?`,
      a: `${a.name}: ${a.verifiedSource}. ${b.name}: ${b.verifiedSource}.`,
    },
  ];
}

let cached;

export function getComparisons() {
  if (cached) return cached;
  const list = [];
  const skipped = [];
  const seen = new Set();
  for (const pair of REQUESTED_PAIRS) {
    const A = locate(pair.a);
    const B = locate(pair.b);
    if (!A || !B) {
      skipped.push(`${pair.a} vs ${pair.b}`);
      continue;
    }
    const a = A.tool;
    const b = B.tool;
    const slug = pair.slug || `${pair.a}-vs-${pair.b}`;
    if (seen.has(slug)) throw new Error(`Duplicate comparison slug: ${slug}`);
    seen.add(slug);
    if (pair.a === pair.b) throw new Error(`Comparison pair is the same tool: ${pair.a}`);
    const path = `/compare/${slug}/`;
    const url = `${SITE}${path}`;
    const sameCategory = A.category.slug === B.category.slug;
    const title = `${a.name} vs ${b.name}: Rankings & Pricing | Vibe Ranked`;
    const description = clip(
      sameCategory
        ? `${a.name} is ranked #${a.rank} (${a.pricing}) and ${b.name} is ranked #${b.rank} (${b.pricing}) in ${A.category.name} on Vibe Ranked. ${a.name}: ${a.pricingNote}. ${b.name}: ${b.pricingNote}.`
        : `${a.name} is ranked #${a.rank} in ${A.category.name} (${a.pricing}) and ${b.name} is ranked #${b.rank} in ${B.category.name} (${b.pricing}) on Vibe Ranked. ${a.name}: ${a.pricingNote}. ${b.name}: ${b.pricingNote}.`
    );
    list.push({
      slug,
      path,
      url,
      title,
      description,
      a,
      b,
      categoryA: A.category,
      categoryB: B.category,
      sameCategory,
      faqs: faqs(a, b, A.category, B.category),
    });
  }
  if (skipped.length) console.warn(`Skipped comparison pairs missing from tools.json: ${skipped.join('; ')}`);
  cached = list;
  return list;
}

export function comparisonsForCategory(categorySlug) {
  return getComparisons().filter((c) => c.categoryA.slug === categorySlug || c.categoryB.slug === categorySlug);
}

export function comparisonsForTool(toolSlug) {
  return getComparisons().filter((c) => c.a.slug === toolSlug || c.b.slug === toolSlug);
}
