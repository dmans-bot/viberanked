# Vibe Ranked releases log

Running log of feed additions and listing fixes for the weekly CEO report. Newest first.

## 2026-10-22 (daily release scan)

### Releases feed
- **Added:** Google Cloud Agent Compute Engine (2026-10-22) — purpose-built, hardware-isolated microVM runtime for AI agents (fast boot, pause/resume, per-agent identity) announced at AGNTCon + MCPCon; preview "in the coming months", plus expanded agent governance. Official: [Google Cloud blog](https://cloud.google.com/blog/topics/ai-infrastructure/introducing-agent-compute-engine-and-expanded-agent-governance).
- **Added:** Anthropic Claude Duet research preview (2026-10-21) — standalone proactive agent app (iOS, Android, claude.ai) running on Claude Opus 5.5 with its own cloud VM/browser; waitlist for US Pro and Max, uses plan limits. Official: [Claude](https://claude.com/resources/articles/claude-duet), [help center](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet); date confirmed by CNBC (Wed Oct 21).
- **Added:** Recursive Flint (2026-10-21) — 40B-total / 2.5B-active MoE local coding model, Apache 2.0 weights on Hugging Face, 125+ tok/s on M4 Pro MacBook Pro, up to 512k context; works with llama.cpp, Ollama, LM Studio, vLLM, SGLang. Official: [Recursive](https://recursive.com/updates/introducing-recursive-flint), [HF](https://huggingface.co/RecursiveSI/flint); date confirmed by TechCrunch (Oct 21).

### Ranking slots
- No new ranking tools. Claude Duet is a personal-agent app (not a builder tool category); Flint is a model, not a directory product.

### Listing fixes
- **Replit:** Pricing note updated: [replit.com/pricing](https://replit.com/pricing) now lists only Core ($20/mo, $18/mo annual), Pro ($100/mo, $90/mo annual) and Enterprise; the free Starter tier is gone from the pricing page, though [Replit docs](https://docs.replit.com/help/pricing-and-plans) still describe Starter as free. Kept `freemium`, note reflects both.

### Scanned but not added (out of window, already listed, misdated, or niche)
- Qwen3.6-27B (LLM Gateway lists Oct 21, but official HF card/blog date it April 2026)
- Meta Muse Code "launch" (GMT Eight Oct 22 item is stale; Muse Code launched Aug 5 and left beta Aug 31, 2026)
- Mistral Large 4 (already in feed, Oct 6 preview); Muse Spark Open (already in feed)
- DeepSeek DeepInfer inference framework (Oct 20; infra niche)
- NVIDIA Nemotron 3.5 retriever/Kumo/Cosmos 3.5 (Oct 21; enterprise/infra), Vercel Labs fx open-source coverage (announced Aug), Perplexity local Computer agent on Mac, Bria Fibo 2.0, Base Labs Mammoth-1/Elephant-1, Gradium Phonon TTS, Breken, HF Carbon-X
- Rumored Kimi K3.1 ("Kibitz") / Qwen 4 ("Kalmia") on Arena: unconfirmed, watch for official launches

### Shutdown / rename watch
- No shutdowns or renames among listed tools. Cross-checked a third-party price-change log against our notes: Bolt (Pro $25, Lite closed to new sign-ups Oct 14, not listed), Cursor, Copilot, v0, Devin Desktop, ElevenLabs Starter $6 all still accurate. Antigravity free tier loses Claude 4.6/GPT-OSS models Nov 2 (prices unchanged; note still accurate).

## 2026-10-21 (daily release scan)

### Releases feed
- **Added:** OpenAI models + Codex on Google Cloud (2026-10-21) — GPT-6 Astra, GPT-6.1 Sol and GPT-6 Luna rolling out in private preview to select enterprise customers in Google Cloud Model Garden, purchasable via Google Cloud Marketplace; Codex CLI/Desktop can connect to Google Cloud for inference. Official: [OpenAI](https://openai.com/index/openai-models-google-cloud), confirmed by [Google Cloud blog](https://cloud.google.com/blog/products/ai-machine-learning/google-cloud-brings-openai-models-to-customers).
- **Added:** Mistral Voxtral 3 (2026-10-20) — Mini/Small Transcribe 3 (50+ languages, diarization, context biasing), Mini Transcribe Realtime 3, Voxtral TTS 3, plus a voice agent SDK; Mini transcription $0.0035/min, Small $0.004/min (public preview). Official: [Mistral](https://mistral.ai/news/voxtral-3/), dates confirmed on [Mistral docs](https://docs.mistral.ai/models/voxtral-small-transcribe-3-0).
- **Added:** OpenAI API 12-hour prompt caching (2026-10-20) — Responses API option to keep shared instructions/tools/context cached for 12h; 12h cache writes cost 2.5x input. Official: [OpenAI API changelog](https://developers.openai.com/api/docs/changelog).
- **Added:** Vercel `durable-harness` (2026-10-19 blog; announced on X Oct 20) — open-source adapters that make Pi, OpenCode, Codex and Claude Code agent sessions survive crashes/timeouts on Vercel, Postgres or local. Official: [Vercel blog](https://vercel.com/blog/making-every-harness-durable).
- **Added (catch-up):** Kling 4.0 (2026-10-15) — up to 30s single-pass video, Omni Reference with up to 15 assets and 10 keyframes, Kling MCP/CLI; API for enterprises/devs "soon". Missed by earlier scans; added because Kling is a ranked tool. Official: [Kuaishou IR release](https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-officially-launches-next-generation-kling-40-raising/).

### Ranking slots
- No new ranking tools. Video category still full (Veo, Runway, Kling, Luma, Pika, Hailuo).

### Listing fixes
- **Kling AI:** Description now mentions Kling 4.0's 30-second single-pass clips (per Kuaishou release). Pricing note unchanged.

### Scanned but not added (unverifiable date, niche, or not builder tooling)
- Ornith-1.5-122B open coding model (MIT) — HF repo created Oct 16, X coverage says Oct 20; no official dated announcement, skipped
- vLLM TorchTPU / SGLang on TPU (Oct 20; infra niche)
- AWS Polly Generative upgrade (Oct 20; niche)
- Anthropic Claude Platform notes (inference hooks GA for Enterprise, user profiles; Oct 20) and attack-surface research post
- GitHub Copilot CLI 1.0.101 (patch); Copilot model deprecations Oct 19
- Vercel WebSockets GA (Oct 20), FastH3 Omni open video (Hao AI Lab), Beacon (Asymptote Labs), Humans& Ampersand, Runway on Claude Marketplace, Lovable referral credits
- Earlier Oct 15 drops not added: FLUX 3 Image Klein, Krea 3, ElevenLabs Instant Soundtracks

### Shutdown / rename watch
- No shutdowns or renames among listed tools. Spot-checked GitHub Copilot plans (Free / Pro $10 / Pro+ $39 / Max $100, unchanged) and Bolt (Free 1M tokens/mo; Pro $25/mo, $18/mo billed annually, still accurate).

## 2026-10-20 (daily release scan)

### Releases feed
- **Added:** MiniMax M3.1 Flash GA (2026-10-19) — agentic/coding/computer-use model, ~3x faster inference, 70% lower agentic task cost vs M3; $0.15 in / $0.60 out / $0.015 cached per 1M tokens; on MiniMax API, M Plan, MiniMax Code (weights later). Official: [MiniMax blog](https://www.minimax.io/blog/minimax-m31f), pricing confirmed on [platform docs](https://platform.minimax.io/docs/pricing/overview).
- **Added:** Inception Mercury 3 (2026-10-19) — diffusion LLM, 1,068 tok/s, 1M context; $0.20/$0.70 per 1M (50% off at launch); on Inception API, OpenRouter, Baseten, Vercel. Official: [Inception blog](https://www.inceptionlabs.ai/blog/introducing-mercury-3).
- **Added:** OpenAI low-resource languages post (2026-10-19) — GPT-6 Astra 87.4% avg on new open-sourced MultiLangBench (20 languages), GPT-6.1 Sol up to 97.9% on COBOL migration (OpenAI-reported). Official: [OpenAI](https://openai.com/index/low-resource-programming-languages).
- **Added:** Meta Muse Glimmer 30B (2026-10-19) — open-source (Apache 2.0) on-device agentic model, ~4-bit, single-GPU. Official: [Meta AI research](https://ai.meta.com/research/publications/muse-glimmer-30b-an-on-device-agentic-model/).

### Ranking slots
- No new ranking tools. Considered Meta Muse Code (terminal coding agent, $5–$200/mo plans) but it launched Aug 2026, not new; a candidate for a future Coding Agents review rather than a release-scan add.

### Listing fixes
- **Lovable:** Free plan note now reflects the 30/month cap on daily build credits per [Lovable docs](https://docs.lovable.dev/introduction/subscription-plans) (Pro still from $25/mo).

### Scanned but not added (out of window, incremental, or already accurate)
- NVIDIA Nemotron 3.5 Super VL + Bolt (official date Oct 15; out of window)
- Vercel Shop GA (Shopify storefront template; niche)
- Mistral Timestral time-series models, CERN partnership (not builder-tooling)
- Mintlify Autopilot docs agent beta (niche)
- v0 Plus / Replit Starter+Core / Runway Standard notes still accurate (Runway Unlimited ending Nov 30 does not affect listed price)

### Shutdown / rename watch
- No shutdowns or renames among listed tools in this window.

## 2026-10-19 (daily release scan)

### Releases feed
- **Added:** DeepSeek V4.1-Flash-1017 open weights (2026-10-17) — MIT-licensed MoE update with stronger coding/agentic scores; live on DeepSeek API as `deepseek-flash`. Official: [Hugging Face model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017), confirmed via DeepSeek `@deepseek_ai` announcement and [API docs](https://api-docs.deepseek.com/updates).

### Ranking slots
- No new ranking tools. Video category already filled after prior Sora removal (Veo → Hailuo). DeepSeek remains a model/API update, not a new directory product.

### Listing fixes
- **Cursor:** Pricing note updated for The X Subscription ladder on [cursor.com/pricing](https://cursor.com/pricing) — Free; Plus $8 (Grok only); Premium $30; Super $100; Ultra $200; Teams from $30/user; third-party models at API list price on Premium+.
- **Claude Code:** Max note now mentions bundled $100–$200/mo API credits per [claude.com/pricing](https://claude.com/pricing).

### Scanned but not added (out of window, incremental, or already listed)
- Gemini 4 Argon (already in feed, GA Oct 13)
- Meta Muse Spark Open (already in feed, Oct 15)
- OpenAI GPT-Live prompt-to-voice (Oct 16 release notes; feature update)
- Cursor Cloud Agent Canvases (changelog; feature update)
- Claude Code / Agent SDK patch bumps (reliability only)
- Pika $25 credit pack restore (packaging; Starter $10 free-tier note still accurate)

### Shutdown / rename watch
- No new shutdowns or renames among listed tools in this window (Sora / Windsurf→Devin Desktop / Create→Anything already handled earlier).

## 2026-10-23 (daily release scan)

### Releases feed
- **Added:** Ideogram Vector 1.0 (2026-10-22) — editable SVGs from text or images, app + API ($0.10–$0.32 per SVG). Official: [Ideogram Vector](https://ideogram.ai/models/vector/), announced by @ideogram_ai.
- **Added:** Canva Craft (2026-10-22) — Canva's first in-house image model, 2K, 30+ aspect ratios, all users + public API. Official: [Canva Newsroom](https://www.canva.com/newsroom/news/canva-craft/).
- **Added:** OpenAI Decisions API GA (2026-10-22) — GPT-6 Luna, $0.10/1M input, no output charges, 400 questions/request. Official: [OpenAI](https://openai.com/index/decisions-api/) and API changelog.
- **Added:** Agent Skills donated to the Agentic AI Foundation (2026-10-22). Official: [Anthropic](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation).
- **Added:** Microsoft Copilot Code rollout (2026-10-21, Frontier preview) — prompt-to-app builder inside Microsoft Copilot. Official: [Microsoft Copilot blog](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/copilot-code-make-the-power-of-coding-accessible-to-everyone/4562358).

### Ranking slots
- No new ranking tools. Copilot Code is enterprise-only (M365 Copilot license + Frontier), so not a fit for the App Builders ranking yet; revisit at GA. Video category already full.

### Listing fixes
- **Ideogram:** description now mentions editable SVG vector output.

### Scanned but not added (out of window, incremental, or not builder tooling)
- Claude Code Review GA (official date Oct 15; out of window)
- HeyGen Video 1 (launched Sep 30; out of window)
- MiniMax M3.1 Flash open weights (already in feed as Oct 19 GA)
- Gemini API CLI preview (Google post dated Oct 19; experimental, unsupported)
- Claude apps auto mode default next week, Ling 3.1 Flash 1019 (no weights/API), Kimi K3.1 teaser (unconfirmed), Carbon-X DNA model, You.com Inference Router (contact sales)
- Antigravity free tier loses Claude 4.6/GPT-OSS on Nov 2 (prices unchanged; listing note still accurate)

### Shutdown / rename watch
- Arc browser shutting down Dec 22 and Zeabur winding down — neither is listed. No listed tool shut down or renamed.

## 2026-10-26 (daily release scan, covering Oct 23–26)

### Releases feed
- **Added:** Nanbeige4.3-33B (2026-10-24) — Apache 2.0 open weights, 33B agentic coding model, 512K context; self-reported 80.9 Terminal-Bench 2.1. Official: [Hugging Face](https://huggingface.co/Nanbeige/Nanbeige4.3-33B) (created 2026-10-24 02:49 UTC).
- **Added:** Kimi K3.1 Pro (2026-10-23) — 3T-class, 1M context, $2/$10 per 1M tokens (Highspeed $4/$20), open weights due by Nov 4. Official: [Kimi API docs](https://platform.kimi.ai/docs/guide/kimi-k3-1-pro-quickstart), Moonshot forum announcement.
- **Added:** Replit Monitoring Agent (2026-10-23) — autonomous production triage + validated fixes, optional auto-republish. Official: [Replit changelog](https://docs.replit.com/updates/2026/10/23/changelog).
- **Added:** OpenAI Agents API scheduled automations (2026-10-23, beta) — cron/one-time schedules, agents can manage their own. Official: [OpenAI docs](https://developers.openai.com/api/docs/guides/agents-api/sessions/automations) and OpenAI community announcement.

### Ranking slots
- No new ranking tools. Video category is full; Seedance 2.5 4K is enterprise-only with no API yet, LTX-2.5 has no stated release date.

### Listing fixes
- **Bolt.new:** pricing note now includes Pro $18/mo billed yearly (verified on [bolt.new/pricing](https://bolt.new/pricing)); Free 1M tokens/mo still accurate.

### Scanned but not added (incremental, out of window, or not verifiable)
- Claude Code 2.1.310 (fixes), Claude desktop redesign, Vercel CLI budgets/feedback, Vercel Kimi K3.1 on AI Gateway, NVIDIA Nemotron 3.5 Bolt (date unclear), GPT-6.1 Terra (leak only), Theo's tstack (community skills), Sume API, Seedance 2.5 4K (enterprise-only).

### Shutdown / rename watch
- Google shut down the Veo 3.1 preview endpoints in the Gemini API on Oct 22; our Veo listing is Flow-based (50 free credits/day still accurate), so no change. Replit pricing page still omits the free Starter tier (note accurate). No listed tool shut down or renamed.

## 2026-10-27 (daily release scan, covering Oct 25–27)

### Releases feed
- **Added:** OpenAI GPT-6.1 Terra (2026-10-26) — fast computer-use/visual-reasoning model, 50.3% Terminal-Bench 4.0 at max effort, $1 in / $0.05 cached / $5 out per 1M tokens; in ChatGPT Work + Codex (Plus/Pro/Enterprise/Edu) and API as `gpt-6.1-terra`. Official: [OpenAI](https://openai.com/index/introducing-gpt-6-1-terra), date confirmed on the [OpenAI API changelog](https://developers.openai.com/api/docs/changelog) (Oct 26).
- **Added:** Runway App Studio (2026-10-26) — prompt-to-app builder for creative tools on Runway's image/video/audio models; included in all paid plans, uses existing credits. Official: [Runway](https://runway.com/news/company-news/introducing-runway-app-studio).
- **Added:** Entire agent-first Git forge (2026-10-26) — Trails (agent-scored evals instead of PRs), Continuous Memory, Buildkite/Depot CI; available to every developer. Official: [Entire](https://entire.com/news/entire-launches-an-independent-git-forge-for-agent-human-collaboration).
- **Backfilled (missed earlier):** Cursor Agent SDK GA (2026-10-20; SDK changelog lists 0.3.0 GA on Oct 23). Official: [Cursor blog](https://cursor.com/blog/agent-sdk).
- **Backfilled (missed earlier):** ElevenLabs Eleven Realtime v1 Mini/Max (2026-10-20) — speech-to-speech agent models, 90+ languages, OpenAI Realtime API-compatible. Official: [ElevenLabs](https://elevenlabs.io/blog/realtime).

### Ranking slots
- No new ranking tools. Video candidates checked: FLUX 3 Max by fal (Oct 19, API-only, promo pricing), LTX-2.5 (Aug 11, open weights), Kling 4.0 (already listed); none clearly beats the current six on verified consumer access/pricing. Fern 0.1 (Mirendil, Oct 26) has no public access or pricing yet.

### Listing fixes
- None needed. Runway Standard $15/mo and App Studio-in-paid-plans consistent; Cursor, ElevenLabs, OpenAI notes still accurate.

### Scanned but not added (incremental, out of window, or not verifiable)
- Mirendil Fern 0.1 (10M context, "coming soon" access), Bito Governor model router, Google EGM plugin, Microsoft Scope benchmark, Copilot assisted permissions GA (Oct 26) + Copilot CLI v1.0.104, Vercel custom monitors / Agent alert validation (Oct 26), Krea 3 and Kling 4.0 (Oct 15), FLUX 3 Max (Oct 19), Eleven v4 (Sep 28), Ling-3.1-flash-1019, Riverside Agents, Pomerado, Claude Enterprise unified Chat+Cowork.

### Shutdown / rename watch
- Gemini API (Oct 26): new paid-tier projects using generateContent now store requests by default (`store=true`); opt out per request or in Logs settings. No listing change. No listed tool shut down or renamed.

## 2026-10-28 (daily release scan, covering Oct 26–28)

### Releases feed
- **Added:** DiffuSpace Clover-35B-A3B-Preview (2026-10-28) — Apache 2.0 open-weight diffusion LLM (35B MoE, ~3B active, 128K context), derived from Qwen3.6-35B-A3B; self-reported 73.6 SWE-bench Verified, 51.7 Terminal-Bench 2.1, 680 tok/s on one GB300. Only a Transformers path (~69 GB GPU) works today. Official: [Hugging Face](https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview), [DiffuSpace blog](https://diffuspace.ai/blog/clover-35b/).
- **Added:** Replit Cloud Agents for existing repos (2026-10-27) — plain-language changes to GitHub/GitLab repos with live preview, tested PR/MR plus video; Pro & Enterprise; Slack integration for all. Official: [Replit blog](https://replit.com/blog/anyone-can-bring-ideas-to-company-codebase).
- **Added:** Liquid AI LFM3 (2026-10-27) — six open-weight ~2B models (text, VL with video, audio, omni, d1 decision) on LFM3-1.7B-Base; single-GPU fine-tuning, on-device. Official: [Hugging Face blog](https://huggingface.co/blog/LiquidAI/lfm3).

### Ranking slots
- No new ranking tools. MAI Image 2.7 (Oct 27) is an editing preview only on Arena/Artificial Analysis/MAI Playground; Genie 4 (Oct 27) is trusted-tester research preview only.

### Listing fixes
- None needed. Replit listing (Core $20/mo, Pro $100/mo) consistent; Cloud Agents sit in Pro/Enterprise.

### Scanned but not added (incremental, out of window, or not verifiable)
- Google Genie 4 (research preview), Gemini Robotics ER 2 (enterprise robotics preview), MAI Image 2.7 (editing preview), Gemini 4 Argon in Antigravity (Oct 13, already listed), Judgment Labs GA, Neywa Labs Nativ, GLM-5.5-Flash (unconfirmed listing), Claude Code 2.1.312, Codex CLI 0.165.0, Copilot CLI 1.0.105, Gemini CLI 0.66.0, Amp Android app, OpenCode 2.2.0, MiniMax M3.1 Flash GGUFs, Ling-3.1-flash-1019 (already skipped).

### Shutdown / rename watch
- No listed tool shut down, renamed, or changed pricing in this window.

## 2026-10-29 (daily release scan, covering Oct 27–29)

### Releases feed
- **Added:** Google DeepMind Gemini 4 Carbon (2026-10-28) — new frontier model, #1 on Artificial Analysis Intelligence Index v5 (59); coding, long-horizon agentic and cybersecurity gains (SEC-bench Pro 88.2%). Initially limited to cyber defenders via the Fairwind Program; developer/consumer access "soon" at intro $2/$10 per 1M tokens (later $4/$20). Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/).
- **Added:** GitHub Copilot Fusion GA (2026-10-28) — Standard/High/Max effort model routing and orchestration (single, cascade, critique); all Copilot plans; billed per model used, 30% discount for a limited time. Official: [GitHub changelog](https://github.blog/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/).
- **Added:** GitHub Copilot app Projects, public preview (2026-10-28) — multi-repo parallel agent work with shared context; computer use public preview. Official: [GitHub changelog](https://github.blog/changelog/2026-10-28-github-copilot-app-universe-releases/).
- **Added:** Vercel CI beta (2026-10-28) — Turborepo-driven affected-task CI on per-task compute, all plans. Official: [Vercel blog](https://vercel.com/blog/introducing-vercel-ci).
- **Added:** Particle-1 (2026-10-28) — SWE model post-trained on DeepSeek V4.1 Flash, 28–52% fewer output tokens at comparable accuracy; Particle API ($0.30/$1.20 per 1M per blog footnote, not put in the feed text). Official: [Particle blog](https://particle.ai/blog/introducing-particle-1).
- **Added:** NVIDIA Nemotron 3.5 Transcribe (2026-10-28) — open-weight 30B-A4B promptable ASR (40 languages, diarization, translation, audio Q&A). Official: [Hugging Face blog](https://huggingface.co/blog/nvidia/nemotron-transcribe-granary).
- **Added:** AssemblyAI-TTS-1 GA (2026-10-27) — voice-agent TTS, ~90 ms to first audio, $15 per 1M characters, unlimited concurrency. Official: [AssemblyAI blog](https://www.assemblyai.com/blog/text-to-speech-api).

### Ranking slots
- No new ranking tools; video slot stays empty. No new consumer video model with verified public access/pricing in the window (Seedance 2.5 Oct 23 is a staged regional rollout/enterprise trial; FLUX 3 Max by fal Oct 19 API-only; Hy-Nomas Oct 21–23 research open weights).

### Listing fixes
- None needed. GitHub Copilot: Fusion replaces the Auto option, plan prices unchanged per changelog. Cursor's new plan lineup already reflected. Affiliate links untouched.

### Scanned but not added (incremental, out of window, preview-only, or not verifiable)
- Rime Prism speech-to-speech (Oct 28; no public access/pricing details), GitLab Orbit GA (Oct 29; enterprise Premium/Ultimate add-on), Copilot image gen in chat (Oct 28 preview), Copilot JetBrains local sandboxes/NES GA, Codex CLI 0.165.0 Vertex provider, Claude Code 2.1.312, Mistral Timestral (forecasting), SenseNova 6.8 Code2Video, Articul8 Bivia, Giotto Alto/Solo, Tavus Griffin, Vercel fx in T3 Code, SuperPlane 1.0, Qwen4 (teased for next week, not released), DeepSeek V4.1 Flash Cyber (gateway listing only, no official source found), OpenAI–ServiceNow partnership.

### Shutdown / rename watch
- No listed tool shut down, renamed, or changed pricing in this window. Noted: Google stopped selling Gemini Code Assist Standard/Enterprise (Oct 9) and Firebase Studio is sunsetting; neither is listed.

## 2026-10-30 (daily release scan, covering Oct 28–30)

### Releases feed
- **Added:** Mistral Large 4 (Le Chonk) open weights (2026-10-29) — improved 1T-param multimodal MoE, "best open-weight model for coding", cyber-defense gains; modified-MIT license (MaaS providers need a commercial license); API $0.70 in / $0.07 cached / $2.10 out per 1M. Official: [Mistral](https://mistral.ai/news/mistral-large-4-oss/).
- **Added:** Factory Droid 1.0 (2026-10-29) — programmatic tool calling by default (sandboxed JS Script tool), self-reported Terminal-Bench 4 wins over Codex/Claude Code/Cursor at lower cost; desktop (macOS/Windows), terminal, TypeScript SDK. Official: [Factory](https://factory.com/news/frontier-harness).
- **Added:** Pika H3 Flex (2026-10-29) — open-weight post-trained MiniMax H3 video model (480p/768p with audio locally; 1080p–4K upscaling, stems hosted); in the Pika app Nov 2. Official: [Pika blog](https://pika.art/blog/pika-h3-flex).
- **Added:** Canva Brush (2026-10-29, date inferred from "a week after" Craft on Oct 22) — design-editing VLM in Canva AI for Pro subscribers. Official: [Canva newsroom](https://www.canva.com/newsroom/news/canva-brush/).

### Ranking slots
- No new ranking tools; video slot stays empty. Pika H3 Flex is a model from an already-listed tool (Pika); Mischief 1 (Biological Computing Co., fal/OpenRouter API) not verified from an official page and API-only.

### Listing fixes
- None needed. Mistral listing is generic (free plan, Pro, pay-as-you-go API) and still accurate; Pika listing unchanged (Flex app pricing not announced).

### Scanned but not added (incremental, out of window, or not verifiable)
- Cursor Agent SDK GA (Oct 20/23, out of window), OpenAI Model Spec update (policy, not a tool), Vercel Firewall AI Bots rules (incremental), Anthropic Usage and Cost Analytics API beta (incremental), Local Code for Mac (Draw Things team), Tencent Marvis Coding Manager (China-only), Kakao Kanana-2-embedding, Simulon Reality-Aware Rendering, HeyClicky overlays, GitHub Copilot code review Max tier (part of Universe), Qwen4 (still teased for next week), Mischief 1.

### Shutdown / rename watch
- No listed tool shut down, renamed, or changed pricing in this window.

## 2026-11-02 (daily release scan, covering Oct 30 – Nov 2)

### Releases feed
- **Added:** Meituan LongCat-2.5 (2026-11-02) — 1.6T-param (~48B active) native multimodal MoE for long-horizon agentic coding, visual coding, design and 3D; works with Claude Code/Codex/Hermes harnesses; on longcat.ai and the LongCat API (changelog version 2026-11-02). Official: [LongCat blog](https://longcat.ai/blog/longcat-2.5/).
- **Added:** Claude plan rename (2026-10-30) — Max 5x is now Max ($100/mo), Max 20x is now Ultra ($200/mo, no price change), 10x Pro weekly usage, no five-hour limit for verified accounts. Official: [Claude Help Center](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan).
- **Added:** Gemini API Computer Use GA (2026-10-30), plus mention of the beta `gemini-api` CLI (Oct 27). Official: [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog).
- **Added:** Lovable project import (2026-10-29, rolling out) — import apps from Replit, Bolt, v0, Base44, Manus or any ZIP, or rebuild a public site from its URL; first import free. Official: [Lovable docs](https://docs.lovable.dev/features/projects/import-project).

### Ranking slots
- No new ranking tools; video slot stays empty (no new consumer video tool with verified public access and pricing in the window).

### Listing fixes
- **Fixed:** Claude Code pricing note now names Max ($100/mo) and Ultra ($200/mo, formerly Max 20x), with $100/$200 monthly API credits per the Claude Help Center; verifiedSource points to the Ultra plan article.

### Scanned but not added (out of window, prototype, rumor, or not verifiable)
- Vercel Labs agent-desktop 1.0 (Oct 27, out of window; 1.0.2 Oct 30 is a patch), DeepSeek dsh-superagent (Oct 31, README calls it a research prototype, not an official product), Aura Autopilot open-source game QA agent, Nace AI Drex Max v1, Nanbeige4.3-33B, LobeHub v2.3.0, Microsoft Research TokenEconomizer, ElevenLabs SFX v3 (Oct 29), Cursor marketplace backdoored Claude Code extension notice (Oct 29 security incident, not a release), MecAgent paused free-tier data collection (not listed), Qwen4 (still unreleased; only client-code prep and "next week" claims), GPT-6.2 Astra / Claude Mythos 5.5 (leaks only).

### Shutdown / rename watch
- Claude Max 20x renamed to Ultra (fixed above). No listed tool shut down.

## 2026-11-03 (daily release scan, covering Nov 1–3)

### Releases feed
- **Added:** Anthropic message threads, public beta (2026-11-02) — Messages API keeps the conversation server-side so each later request sends only new messages; ~35% lower median TTFT on 500k–1M token Claude Code requests; prices and rate limits unchanged; threads expire 5 min after last request. Official: [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview).
- **Added:** Runway Dev plugins for Claude Code, Codex and Cursor (2026-11-02) — one install connects a coding agent to a Runway Dev account via the Runway Dev MCP and skills. Official: [Runway news](https://runway.com/news/developers/runway-dev-plugins-for-coding-agents).
- **Added:** Hume Audio Decision API (2026-11-02) — audio-native model returning probabilities for developer-defined yes/no, choice, scale and span questions; API access via waitlist, playground available. Official: [Hume blog](https://www.hume.ai/blog/introducing-hume-audio-decision-api).
- **Added:** OpenAI shared ChatGPT + Codex usage allowance from December (2026-11-01; help article published over the Oct 31–Nov 1 weekend, page showed "Updated: 2 days ago" on Nov 3) — token-based shared pool for Plus, Pro and Business; Instant chat exempt; exact December date and allowance size not published. Official: [OpenAI Help Center](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits).

### Ranking slots
- No new ranking tools; video slot stays empty (no new consumer video tool with verified public access and pricing in the window; Mischief 1 is still API-only via fal/OpenRouter, and each::labs Lockstep has no official verification).

### Listing fixes
- None needed. Codex pricing note (Plus $20, Pro from $100) still accurate; shared allowance takes effect in December, so the listing can be revisited then. Hume listing still generic and accurate.

### Scanned but not added (incremental, enterprise-only, out of window, or not verifiable)
- Devin hierarchical budgets (Nov 2, enterprise admin feature), Replit Cloud Agents (Oct 30 changelog, Enterprise only), OpenAI Dots model expansion (Nov 2, Tibo post says "working on", no rollout), ChatGPT Chat/Work tab merge (email to select users), Eleven Realtime v1 Mini/Max (published Oct 20, out of window), Google Cloud Developer plugin for Antigravity (Sep 10), JetBrains Mellum2.1 (release date unclear), ServiceNow Apriel Voice 27B Preview (research preview), Deep Principle Hydrogen-1.0 (science model), Wanaka Studio 1.0, AWS Step Functions in AgentCore Gateway, xAI grok-imagine-image-quality retirement (not listed), Kimi K3.1 Pro weights (promised by Nov 4, not yet out), Qwen4 (still unreleased), Claude Mythos 5.5 / GPT-6.2 Astra / Fable 5.5 (rumor/leaks only).

### Shutdown / rename watch
- No listed tool shut down, renamed, or changed pricing in this window.

## 2026-11-04 (daily release scan, covering Nov 2–4)

### Releases feed
- **Added:** Tencent Hy4 (2026-11-04) — new flagship Hunyuan model with first-time image understanding and computer use (CLI and GUI), 1M context, stronger front-end/game-dev coding; live in CodeBuddy, Tencent Cloud TokenHub and OpenRouter at ~$0.90/$2.70 per M input/output tokens; open weights "in the coming days". Official: [Tencent announcement](https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/).
- **Added:** VS Code 1.145 (2026-11-04) — remote agent app previews and canvases, cron schedules for local automations, mixed harnesses in one session (preview), chat verbosity modes, attach files from anywhere. Official: [VS Code release notes](https://code.visualstudio.com/updates/v1_145).
- **Added:** GitHub Copilot in JetBrains Air (2026-11-03) — Copilot as an ACP agent in Air, local or sandboxed cloud tasks via Air Teams, billed to the Copilot plan. Official: [GitHub Changelog](https://github.blog/changelog/2026-11-03-github-copilot-is-now-available-in-jetbrains-air/).

### Ranking slots
- No new ranking tools; video slot stays empty (no new consumer video tool with verified public access and pricing in the window; FilmLume is a Peerlist launch with no official verification yet).

### Listing fixes
- None needed. No listed tool shut down, renamed, or changed pricing in this window.

### Scanned but not added (old, enterprise-only, unverified, or not yet shipped)
- MiniMax M3 (some outlets dated it Nov 3, but the official blog and Hugging Face repo date it June 2026), Kimi K3.1 Pro open weights (promised by Nov 4; still no Moonshot Hugging Face repo at scan time), NorthCUA open computer-use models (weights posted Oct 30–Nov 1, research-oriented), Claude plugin auto-connect for Team/Enterprise (Nov 3, admin beta), Beacon open-source agent memory (Product Hunt launch Nov 3, early), Kimi game-dev solution (Nov 4, mostly China partner integrations), Xogot Godot AI agent, Crouton Alpha (anonymous stealth model on OpenRouter), Levanto Sage2, GPT-6.1 Terra (Oct 26, out of window).

## 2026-11-05 (daily release scan, covering Nov 3–5)

### Releases feed
- **Added:** Kimi K3.1 Pro open weights (2026-11-04) — Moonshot published the promised weights: 2.8T-total / ~104B-active multimodal MoE, 1M context, ~1.56 TB repo, Kimi K3.1 Pro License (MIT-style with conditions for very large services). Official: [Hugging Face](https://huggingface.co/moonshotai/Kimi-K3.1-Pro).
- **Added:** GPT Image 2.6 Sunburst and Flare (2026-11-04) — SVG and animated GIF output, `complexity` setting, markup-guided editing for 2.5/2.6. Official: [OpenAI API changelog](https://developers.openai.com/api/docs/changelog).
- **Added:** Cognition SWE-2 Flash (2026-11-04) — 276B/12B-active coding model on Inkling-Small, 3x faster and one-fifth the price of SWE-2, in Devin Desktop and CLI, free through Nov 30; no public API or weights. Official: [Cognition blog](https://cognition.com/blog/swe-2-flash).
- **Added:** Lovable Dreaming (2026-11-04) — background cleanup of project memory and AGENTS.md rules on paid plans, no credits used. Official: [Lovable changelog](https://docs.lovable.dev/changelog).
- **Added:** Replit Agent in Slack (2026-11-03) — Replit Agent works on projects and answers in Slack channels. Official: [@Replit on X](https://x.com/Replit/status/2117689305019887899).

### Ranking slots
- No new ranking tools; video slot stays empty (only Synthesia-in-ChatGPT, Facy.ai, FilmLume and MCP integrations surfaced, none a verified consumer video generator with public pricing).

### Listing fixes
- None needed. No listed tool shut down, renamed, or changed pricing in this window.

### Scanned but not added (prototype, niche, non-commercial, or already covered)
- DeepSeek Super-Agent (Nov 4, prototype), Baidu ERNIE 5.5 Flash Base (Nov 5, base model), webAI TwIL-8B (non-commercial license), Sarvam Prism decision model (Nov 3), Atlassian Code Reviewer GA (Jira-bundled), Anthropic FlashProve (research prototype), Claude plugin auto-connect (Team/Enterprise beta), Bolt mobile and Bolt for Microsoft Teams, Fireworks Nexus Desktop, Crouton/Pulse Alpha stealth models, T3 Code and Aether (community tools), Wanaka Studio 1.0, Tencent Hy4 full release coverage (already in feed Nov 4).

## 2026-11-06 (daily release scan, covering Nov 4–6)

### Releases feed
- **Added:** Cursor Live Apps (2026-11-05) — cloud agents build and deploy shareable apps (Postgres, Cursor SSO auth, security checks before publish) on paid plans with cloud agents; Origin + GitHub. Official: [Cursor changelog](https://cursor.com/changelog/build-live-apps).
- **Added:** Gemini Omni 1.2 Flash GA (2026-11-05) — 15s native clips, multi-turn conversational editing, stronger reference adherence, 30% cheaper at $0.07/sec 720p; Gemini API, Google Cloud, Flow, Vids (3 free 15s clips/mo), Gemini Ultra. Official: [Google blog](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/).
- **Added:** Inkling 2 Small (2026-11-05) — Thinking Machines 594B/17B-active multimodal MoE (image input, variable effort, 1M context); on Tinker now, Apache 2.0 weights planned next week after safety testing. Official: [Thinking Machines](https://thinkingmachines.ai/news/inkling-2-small/).
- **Added:** GPT-6 Cyber (2026-11-05) — OpenAI cybersecurity model for scoped vulnerability research (Critical preparedness); Daybreak Red API/Codex for approved customers. Official: [OpenAI](https://openai.com/index/introducing-gpt-6-cyber).
- **Added:** Mistral Studio managed agents & apps (2026-11-05) — durable managed agents (Agents SDK), workflow builder from natural language, `mistral apps` deploy, HTTP connectors, evaluations. Official: [Mistral](https://mistral.ai/news/build-with-studio/).
- **Added:** GitHub Copilot in Xcode coding assistant (2026-11-04) — public preview in Xcode 27.3 beta, billed to Copilot plans; extension remains separate. Official: [GitHub Changelog](https://github.blog/changelog/2026-11-04-github-copilot-is-now-available-in-xcodes-coding-assistant/).

### Ranking slots
- No new ranking tools; video slot stays empty. Gemini Omni 1.2 Flash is a Google model/API update already reachable via Flow/Vids (Veo remains the ranked Google video product), not a distinct new consumer video directory tool. GPT-6 Cyber is Daybreak-restricted security research; Inkling 2 Small is a model/API, not a directory product.

### Listing fixes
- **Cursor:** Description now mentions Live Apps that deploy shareable hosted apps (pricing unchanged per [cursor.com/pricing](https://cursor.com/pricing)).

### Scanned but not added (consumer niche, incremental, tease, or already covered)
- Claude Personal Finance via Plaid (Nov 5; consumer money Q&A, not builder tooling)
- Qwen "The becoming begins" teaser on X (Nov 6; no official Qwen 4 product page yet)
- Factory Droid 1.3–1.5, Amp GitLab/orbs, Antigravity CLI 1.5.x, Codex CLI 0.167, Copilot CLI 1.0.106 (patch/feature increments)
- Replit SMFL enterprise case study (not a product release)
- Rumored GPT-6.2 Astra day (unconfirmed / not shipped)

### Shutdown / rename watch
- No shutdowns or renames among listed tools in this window.

## 2026-11-09 (daily release scan, covering Nov 6–9)

### Releases feed
- **Added:** Seedream 5.5 (2026-11-09) — ByteDance Seed image model: stable multi-turn editing up to 100 rounds, native RGBA transparent assets, better realism and small text; Pro version to follow. Official: [ByteDance Seed](https://seed.bytedance.com/en/blog/more-realistic-images-more-stable-editing-across-100-rounds-introducing-seedream-5-5).
- **Added:** Cursor Voice Chat with Agents (2026-11-06) — realtime voice calls with agents across Agents Window, IDE, web, iOS; Grok Voice; ZDR with Privacy Mode. Official: [Cursor changelog](https://cursor.com/changelog).
- **Added:** Apple Xcode plugin for Claude Code (2026-11-06) — Apple Inc.-authored plugin in the official Claude Code marketplace (build/run/test, SwiftUI previews, simulators, build logs, Apple docs). Official: [claude-plugins-official PR #6338](https://github.com/anthropics/claude-plugins-official/pull/6338).

### Ranking slots
- No new ranking tools; video slot stays empty (no new verified consumer video generator with public pricing this window).

### Listing fixes
- **Pika:** Pricing note now shows Starter's 600 monthly credits (price unchanged at $10/mo) per [pika.art/pricing](https://pika.art/pricing).
- **Bolt.new:** Checked after reports Pro dropped newest-model/MCP access; listed price ($25/mo, Free 1M tokens/mo) still matches [bolt.new/pricing](https://bolt.new/pricing), so no change.

### Scanned but not added
- Tencent Hy4 full API rollout (already in feed Nov 4; weights still not public), Ling-3.2-flash (Nov 5), Qoder "Qoduck" stealth model, Nous Arete-27B fine-tune, TokenRhythm NeoHorse-1.5-Flash (limited beta), Qwen Office 2.0 (office suite), CMDAI CODE 1.0, Meta's Conductor acquisition (not listed), Google EGM plugin (Oct 22, old).

## 2026-11-10 (daily release scan, covering Nov 9–10)

### Releases feed
- **Added:** Claude Fable 5.2 / Mythos 5.2 (2026-11-09) — Fable GA on all platforms (Mythos for verified cyber/life-sciences orgs); better coding/reasoning/vision, up to 30% faster, price cut to $8/$40 per MTok, optional 2.5x fast mode ($16/$80). Official: [Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2).
- **Added:** Meta Muse Ember (2026-11-09) — smallest Muse model for agent volume work; 1M context, 512K output, multimodal input, $0.10/$0.50 per MTok on Meta Model API and Muse Code (`muse-ember-1.0`). Official: [Meta](https://research.meta.ai/blog/muse-ember).
- **Added:** Automattic Spacefast (2026-11-09) — publish what your AI builds (Claude, ChatGPT, Cursor, Codex, etc.) to a private live link with database, domains, versions, comments; plugin/MCP/API/CLI; free Personal, Go $5/mo, Pro $15/member/mo. Official: [spacefast.com](https://spacefast.com/) and [Automattic press release](https://www.prnewswire.com/news-releases/automattic-launches-spacefast-a-new-company-that-gets-apps-and-websites-live-in-seconds-302933038.html).

### Ranking slots
- No new ranking tools. Spacefast is a candidate for Deployment & Backend once it has more track record; Muse Ember is a model, not a directory product. Video category unchanged.

### Listing fixes
- None needed. Anthropic API note cites Sonnet 5.5 pricing, which Fable 5.2 doesn't change; Claude Code plan pricing unchanged.

### Scanned but not added
- MiniMax H3-Image (Nov 9; early-access preview on Hailuo, listed in MiniMax API docs but no launch post or pricing yet — revisit when GA)
- Codenotary AgentMon Live (open-source Claude Code monitor, niche), Entire Trails review platform, Praxivara AI video, Gaxos ArtGen Muse, Facy.ai Image-to-Video Long, Beeble SwitchX 3.0 (VFX niche), Rayline (launches Wednesday), Google Workspace skills, Lovable Jira/Mailjet connectors (incremental)

### Shutdown / rename watch
- No shutdowns or renames among listed tools. Note: MiniMax retires M2.5/M2.7 API models on Nov 18 (not listed individually).

## 2026-11-11 (daily release scan, covering Nov 10–11)

### Releases feed
- **Added:** JetBrains Air in IDEs GA (2026-11-11) — 2026.3 release: run/review Junie, Codex, Claude Code, Copilot, Gemini, Cursor and more via ACP; parallel worktree sessions; agents use IDE inspections, builds, refactorings, debugger; Junie Lite now free. Official: [JetBrains AI blog](https://blog.jetbrains.com/ai/2026/11/air-in-jetbrains-ides-ga/).
- **Added:** Qwen Code 1.0 Preview (2026-11-11) — Qoder harness merged into open-source Qwen Code; multi-provider, native packages, session resume, non-interactive runs (pre-release). Official: [GitHub releases](https://github.com/QwenLM/qwen-code/releases).
- **Added:** MiniMax H3-Image (2026-11-11) — now officially released with open weights: 4K in under 10s, editing, up to 16 references; API, MiniMax Code, Hailuo; 50% off 4K+ in launch week. Official: [MiniMax blog](https://www.minimax.io/blog/minimax-h3-image).
- **Added:** Gemini 4 Carbon GA (2026-11-10) — Google's strongest model for long-horizon coding/agentic/cyber/science; API $2/$10 per MTok (introductory, same as Argon); Ultra subscribers in Antigravity and Gemini app. Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/).
- **Added:** Meituan LongCat-2.5 (2026-11-10) — MIT open-source multimodal agent model, 1.6T total / ~48B active, 1M context. Official: [Meituan tech blog](https://tech.meituan.com/2026/11/10/Meituan-LongCat-2.5-Open-Source.html).

### Ranking slots
- No new ranking tools; video slot unchanged. JetBrains Air/Junie is a possible future Coding Editors candidate.

### Listing fixes
- None needed. Gemini API, AI Studio and Antigravity listing notes stay accurate (no tier changes); Hailuo listing unaffected by H3-Image.

### Scanned but not added
- Baidu ERNIE 5.5 Flash Preview (no official page verified yet; open-source promised Nov 25 — revisit), Gemini Robotics 2.5, NVIDIA GR00T 2 / Alpamayo 2 Edge, PAN 2 world model, Bielik 11B v3.1 (robotics/research/regional), ChatGPT Businesses beta (not builder-focused), Claude Whiteboards/Sheets/Data (workspace features), Grok 4.8 (not released yet), GPT-6.2 (rumor for Nov 13), Meta Muse Code (launched Aug 5, old), 169Pi Alpie Seed (small), Expo Exact (pre-alpha).

### Shutdown / rename watch
- No shutdowns, renames, or pricing changes among listed tools.

## 2026-11-12 (daily release scan, covering Nov 10–12)

### Releases feed
- **Added:** Gemini Decisions API + Gemini Decision 1 (2026-11-11) — closed-set decision model scoring up to 1,000 yes/no, choice and rubric questions per multimodal input (256K tokens) in ~150–250 ms; $0.10 per 1M input tokens, no output billing. Official: [Google blog](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/), [AI Studio docs](https://aistudio.google.com/docs/decisions-api).
- **Added:** Google Antigravity built-in browser agent (2026-11-11 announcement; app v2.30.0+) — auto-invoked browser subagents test localhost apps, read console/network errors, screenshot and verify fixes; personal accounts Free/Plus/AI Pro/AI Ultra, Gemini Flash by default. Official: [Antigravity docs](https://antigravity.google/docs/browser/).
- **Added:** AWS Emulator (2026-11-11) — free CC0 open-source local emulator of AWS services, written entirely by autonomous agents; works with SDKs, CLIs and coding agents, no AWS account needed locally. Official: [About Amazon](https://www.aboutamazon.com/news/aws/how-autonomous-ai-agents-built-aws-emulator).
- **Added:** Cursor Projects multiplayer beta (2026-11-10) — shared task board, shared context and agent-to-agent coordination between teammates' coordinators. Official: [Cursor blog](https://cursor.com/blog/projects-multiplayer).

### Ranking slots
- No new ranking tools; video category still full.

### Listing fixes
- None needed.

### Scanned but not added (niche, out of window, or not builder tooling)
- Runway Praxis-1 open weights (Nov 11; robotics world action model), Zyphra ZONOS3-Mini open TTS (Nov 11), Baidu ERNIE 5.5 Flash Preview (Qianfan API; weights later), Bielik 11B v3.1 / Bielik-One, DeepMind AlphaGenome 2
- GitHub Agentic Workflows GA (Oct 28; out of window), Azure Logic Apps local CLI preview, NVIDIA OpenShell donated to CNCF, Coder Agent Relay for Cursor (private preview)

### Shutdown / rename watch
- No shutdowns, renames or pricing changes spotted among listed tools.

## 2026-11-13 (daily release scan, covering Nov 11–13)

### Releases feed
- **Added:** Gemini 4 Hydrogen (2026-11-12) — fast everyday coding/agent model; AA Index 51 (54 at xhigh), $1.50/$7.50 per MTok flat to 1M context; all AI Studio/Gemini API tiers, Gemini app, Pro/Ultra in Antigravity. Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/).
- **Added:** Antigravity Orchestrator (2026-11-12) — Carbon/Argon plans, Hydrogen executes, with hand-back; near-Carbon Terminal-Bench 4.1 success, 24% less quota, 19% faster. Official: [Antigravity blog](https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity/).
- **Added:** Expo Simulators GA (2026-11-12) — cloud iOS/Android simulators for coding agents; $0.10/min, 60 min/month included on paid plans. Official: [Expo blog](https://expo.dev/blog/introducing-expo-simulators-cloud-simulators-built-for-agents).
- **Added:** Replit Agent commerce + Google Ads (2026-11-12) — buys via Link/Visa with approval (Core/Pro, US); runs Google Ads campaigns. Official: [Replit blog](https://replit.com/blog/replit-agent-ads-commerce).
- **Added:** Inkling 2 Small open weights (2026-11-12) — Apache 2.0, 594B/17B active. Official: [Thinking Machines](https://thinkingmachines.ai/news/inkling-2-small/).
- **Added:** Edge0-145B / Edge0-120B (2026-11-12) — open on-device coding/agent models, ~29GB peak memory. Official: [Edge0 blog](https://edge0.ai/blog/introducing-edge0-145b-frontier-ai-capabilities-on-your-own-computer).

### Ranking slots
- No new ranking tools; video category still full. Expo is a possible future Deployment & Backend candidate.

### Listing fixes
- None needed. Gemini API / AI Studio / Antigravity listing notes remain accurate.

### Scanned but not added
- GPT-6.2 (did not ship; OpenAI's Nov 12 keynote launched Daybreak Red Team / Defense Factory security tools on GPT-6 Cyber), Codex CLI 0.168/0.169 (incremental), Codex banked usage reset, Claude Meetings beta & Claude for Manufacturing (not builder tooling), Perplexity Decider v1.3, Runway Praxis-1 (robotics), World Labs Atlas public release (3D; not verified from official page), Caveman Code (YC launch), Taan v1-preview music, Plurai Simulation, RaylineAI ARC, ci-proto (time series), Problembot (closed access), Meta Muse Code (earlier launch).

### Shutdown / rename watch
- No shutdowns, renames or pricing changes spotted among listed tools.

## 2026-11-16 (daily release scan, covering Nov 13–16)

### Releases feed
- **Added:** Qwen4-Max (2026-11-16) — 2.4T MoE / 71B active, native vision, 1M context, #6 Code Arena; QwenCloud API + Token Plan; smaller open-weight Qwen4 models coming. Official: [Alibaba Cloud blog](https://www.alibabacloud.com/blog/alibaba-unveils-qwen4-max-new-ai-teammate-for-work-creativity-and-discovery_603783).
- **Added:** Tencent Hy4 flash (2026-11-16) — 224B / 12B active, multimodal, 1M context; $0.07/$0.281 per MTok ($0.003 cached); 50% off TokenHub through Nov 30; open weights planned. Official: [Tencent Hy](https://hy.tencent.ai/research/hy4-flash), [@TencentHunyuan](https://x.com/TencentHunyuan/status/2122217770314301469).
- **Added:** Antigravity Dynamic Workflows (2026-11-13, app v2.32.0) — /run-workflow writes and runs a Python script orchestrating parallel/staged agents; AI Pro & Ultra, App + CLI. Official: [Antigravity docs](https://antigravity.google/docs/dynamic-workflows/).
- **Added:** Claude Code Projects update (2026-11-13) — proactive coordinator, /btw & /fork, thread reminders, read-only sharing; public beta Pro/Max. Official: [@ClaudeDevs](https://x.com/ClaudeDevs/status/2121375309287301360).

### Ranking slots
- No new ranking tools; video category still full.

### Listing fixes
- None needed (Lovable, Bolt, Replit, Cursor, Suno pricing notes still match).

### Scanned but not added
- Claude Code desktop custom themes via mods (cosmetic), Claude Code 2.1.323 experimental Code Mode (Nov 12, opt-in), ChatGPT Wallet for dots (Pro US; shopping, not builder tooling), OpenAI science blog, OpenAI Business Hub/Agents beta (Nov 10), Timon open-source agent workstation (small), GitHub Agentic Workflows GA (Oct 28; out of window).

### Shutdown / rename watch
- No shutdowns, renames or pricing changes spotted among listed tools.

## 2026-11-17 (daily release scan, covering Nov 16–17)

### Releases feed
- **Added:** Claude Code desktop iPhone Duo simulator support (2026-11-16, public beta) — Claude folds/unfolds the device to test layouts; can install Apple's App Resizability skill; macOS + Xcode 27.1+. Official: [@ClaudeDevs](https://x.com/ClaudeDevs/status/2122439098740674839).
- **Added:** ngrok MCP server GA (2026-11-16) — all plans incl. free; endpoints, Traffic Inspector, Traffic Policy validator, docs search. Official: [ngrok blog](https://ngrok.com/blog/mcp).
- **Added:** Replit × Microsoft Fabric GA (2026-11-16) — build with Replit Agent on governed Fabric data, deploy into your Fabric tenant. Official: [@Replit](https://x.com/Replit/status/2122396691068543058), [replit.com/partners/microsoft](https://replit.com/partners/microsoft).
- **Added:** Seedance 2.5 Flash on Vercel AI Gateway (2026-11-16) — 4–30s clips with audio, up to 720p/24fps, edit/extend. Official: [Vercel changelog](https://vercel.com/changelog/seedance-2-5-flash-now-available-on-ai-gateway).

### Ranking slots
- No new ranking tools; video category still full.

### Listing fixes
- None needed.

### Scanned but not added
- Qwen4-Max enterprise announcement (Nov 17; already listed Nov 16), Tencent Hy4 flash PR (already listed), OVH Olala mini 7A1B (announced; official launch Nov 19), KiteFishAI NanoI1 (niche), Codex app for macOS (third-party article dated Nov 16, no new official announcement found), Tencent LoopForge open source (not verified from official page), JetBrains TeamCity AI Agents plugin (experimental), Microsoft TokenEconomizer (research), LongCat-Video-Avatar 1.6 / Vimoo 1.0 (open video models, niche), Claude HTML-in-Canvas (opt-in, Chrome/Edge only), OpenAI for Chile / ChatGPT for Healthcare (not builder tooling), Recursive Flint (Oct 21 launch).

### Shutdown / rename watch
- No shutdowns, renames or pricing changes spotted among listed tools.

## 2026-11-18 (daily release scan, covering Nov 17–18)

### Releases feed
- **Added:** Kling Image 4.0 (2026-11-18) — native 8K, up to 2,000 characters of text per image, sets of up to 10 consistent images per prompt; Kling Creative Studio for all users + API. Official: [Kling blog](https://kling.ai/blog/kling-image-4-stunningly-realistic-sharp-precise).
- **Added:** Tencent Hy4 flash open weights (2026-11-18 UTC; Nov 17 ~9:39 PM Arizona) — Hy4 flash, -FP8 and -Base on Hugging Face/ModelScope/GitCode, Tencent Hy License. Official: [@TencentHunyuan](https://x.com/TencentHunyuan/status/2122912575302119554), [Hugging Face](https://huggingface.co/tencent/Hy4-flash-base).
- **Added:** GPT-6.2 Astra and Sol (2026-11-17) — ChatGPT Work, Codex and API; Astra $8/$40 per MTok ($0.40 cached), Sol $2/$10 ($0.10 cached). Official: [OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol/), [@OpenAI](https://x.com/OpenAI/status/2122750124543926515).
- **Added:** MAI Code 2 / MAI Code 2 Flash in GitHub Copilot (2026-11-17) — Code 2 on paid plans, Flash on all plans incl. Free. Official: [GitHub changelog](https://github.blog/changelog/2026-11-17-mai-code-2-and-mai-code-2-flash-in-github-copilot/), [Microsoft AI](https://microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash/).
- **Added:** Devin Bots (2026-11-17) — persistent goal-owning agents that lead teams of Devins. Official: [Devin blog](https://devin.ai/blog/introducing-devin-bots).
- **Added:** Replit Missions (2026-11-17) — budget-capped agent swarms with approval rules and an AI judge; DataCat open-sourced. Official: [Replit blog](https://replit.com/blog/introducing-replit-missions).
- **Added:** Google AI Studio full-stack Android apps (2026-11-17) — Firestore + Google Sign-In, Firebase AI Logic/App Check, personal Google Play publishing, HD emulator with audio. Official: [Google Developers Blog](https://developers.googleblog.com/build-full-stack-android-apps-with-gemini-in-google-ai-studio/).
- **Added:** Vercel eve 1.0 GA (2026-11-17) — open-source production agent framework. Official: [Vercel blog](https://vercel.com/blog/eve-is-now-generally-available).
- **Added:** Claude Platform linked billing beta (2026-11-17) — app users pay for Claude API usage via their own org, no key sharing. Official: [Claude](https://claude.com/resources/articles/linked-billing-on-claude-platform), [release notes](https://platform.claude.com/docs/en/release-notes/overview).
- **Added:** MAI Image 2.7 / 2.7 Flash + MAI Realtime 1 (2026-11-17) — Foundry; Flash ~$10 per 1,000 images; Realtime from $0.01/audio min. Official: [Microsoft AI](https://microsoft.ai/news/microsoft-ignite-2026/).
- **Added:** GitHub Copilot app Ignite releases (2026-11-17) — browser use (public preview), Azure DevOps (preview), GHES GA. Official: [GitHub changelog](https://github.blog/changelog/2026-11-17-github-copilot-app-microsoft-ignite-releases/).
- **Added:** Suno Visuals (2026-11-17) — song-synced clips up to 15s, lyric videos, album art; separate Visual credits. Official: [Suno blog](https://suno.com/blog/introducing-visuals).
- **Added:** Lovable drafts (2026-11-16; missed in the Nov 17 scan) — full-app parallel drafts incl. database, nothing live until accepted + published. Official: [Lovable blog](https://lovable.dev/blog/introducing-drafts).

### Ranking slots
- No new ranking tools; video category still full (6 tools). Devin Bots is a Cognition/Devin product (Devin Desktop already listed); MAI models ship inside GitHub Copilot (listed).

### Listing fixes
- None needed. Vercel changed Standard build billing for new Pro/Enterprise teams to usage-based ($0.014/build minute, Nov 17), but listing note "Free Hobby plan; Pro $20/mo" stays accurate. Kling Black Friday discounts are temporary, so the listing wasn't changed.

### Scanned but not added
- SenseNova Loop-9B open weights (Nov 17; niche), Codex CLI 0.170.0 (Nov 18; incremental, realtime voice in TUI), Claude Code Code Mode @ClaudeDevs post (Nov 17; still experimental opt-in, noted Nov 16), Google AI Studio custom domains (Nov 17 X post only, no details page checked), Replit Desktop local-folder Agent (expansion of June app; X post), Netlify Agent Runner connectors, Cloudflare cf CLI 1.0 RC, Vercel Blob TTLs / Speed Insights soft navs, Seedance 2.5 4K API (no dated official source; reported by TechNode), Gemini Omni 1.2 Flash GA (Nov 5; out of window), HeyGen Avatar 6, ElevenLabs Scribe v3 Live Medical, Antigravity robotics plugin, Gemini Tasks free expansion, Claude Meetings/Whiteboard/Sheets (not builder tooling), ChatGPT for Sales, Astra for Law, MAI Licensed Weights / Decision 1.1, Claude Desktop Latest release channel, OpenAI API usage dashboard update, Mistral teaser (no launch yet), OVH Olala mini 7A1B (official launch Nov 19, not yet out).

### Shutdown / rename watch
- No shutdowns, renames or pricing changes among listed tools. (Industry: Sourcegraph Cody sunsets Jan 31, 2027; Amazon Q Developer in console renamed AWS assistant; neither listed.)

## 2026-11-19 (daily release scan, covering Nov 18–19)

### Releases feed
- **Added:** Eclipse Enclave 1.0 (2026-11-19) — open-source (MIT) sandbox/runtime for running Claude Code, Codex, OpenCode etc. in isolated, policy-controlled containers. Official: [Eclipse newsroom](https://newsroom.eclipse.org/news/announcements/eclipse-foundation-launches-eclipse-enclave-10-bringing-security-and-choice).
- **Added:** Gemini 4 Neon (2026-11-18) — $3/$15 per MTok ($0.15 cached), 1M context; Gemini API/AI Studio, Android Studio, Antigravity (paid Pro/Ultra), Gemini app; in Cursor same day. Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/), [@cursor_ai](https://x.com/cursor_ai/status/2123198346802450926).
- **Added:** Mistral Vibe Desktop (2026-11-18; first mentioned Nov 17) — macOS/Windows app, local or cloud agents, parallel tasks, diffs/PR tracking. Official: [@MistralAI](https://x.com/MistralAI/status/2123073168659141119).
- **Added:** Perplexity Orchestrator API (2026-11-17; missed Nov 18) — one key/bill for 45+ models, provider failover, OpenAI/Anthropic formats. Official: [Perplexity blog](https://www.perplexity.ai/hub/blog/introducing-orchestrator).

### Ranking slots
- No new ranking tools; video category still full. Gemini 4 Neon ships inside already-listed Gemini API / AI Studio / Antigravity; Vibe Desktop is under listed Mistral AI.

### Listing fixes
- None needed. Luma moved Omni Flash API to per-second billing (reported by third party), but listing note (Plus $30/mo) is unaffected.

### Scanned but not added
- Genie 4 in Project Genie (Ultra; world model, not builder tooling), OpenAI background-mode discount up to 40% for GPT-6.2 (X post, details truncated), Claude Code 2.1.325–2.1.327 (incremental), Cursor v2026.11.17 (incremental), RadixArk DaisyRose-27B / Unisound U2-Flash-1118 / Phancy Phai-A1 & M1 (niche), Apple FastFrames (research-only license), Revenium Sidekick, IDrive AI Agents Backup, Replit & Co. creator program, Perplexity Teammates on mobile, Anthropic IPO priced at $83 (not a product).

### Shutdown / rename watch
- No shutdowns, renames or pricing changes among listed tools.

## 2026-11-20 (daily release scan, covering Nov 19–20)

### Releases feed
- **Added:** TestSprite 4.0 (2026-11-20) — independent testing agent that re-tests every change against what the app should do, in real browsers; MCP server + open-source CLI, free tier. Official: [testsprite.com](https://www.testsprite.com/) (launch press release via ACCESS Newswire, Nov 20).
- **Added:** Ideogram 4.6 (2026-11-19) — precise multi-step editing + generation up to 4K, Generate and Precise Edit API endpoints; #1 on Rapidata multi-step edit leaderboard. Official: [Ideogram](https://ideogram.ai/models/4.6/).
- **Added:** Genie 4 in the Gemini API / AI Studio (2026-11-19) — interactive 720p/24fps worlds with native audio for developers. Official: [Google blog](https://blog.google/innovation-and-ai/technology/developers-tools/genie-4-in-gemini-api/), [@GoogleAIStudio](https://x.com/GoogleAIStudio/status/2123479057996116143).
- **Added:** Kling 4.0 native 4K + 10-bit HDR (2026-11-19) — app and text/image/omni-video APIs; HDR adds a per-second API fee. Official: [Kling API updates](https://kling.ai/document-api/updates/api), [@Kling_ai](https://x.com/Kling_ai/status/2123431119903461709).
- **Added:** GPT-Live-1.1 in the API (2026-11-19) — better accents/pronunciation/transcription, standby mode to cut idle cost. Official: [OpenAI API changelog](https://developers.openai.com/api/docs/changelog), [model page](https://developers.openai.com/api/docs/models/gpt-live-1.1), [@OpenAIDevs](https://x.com/OpenAIDevs/status/2123506733524136446).
- **Added:** Gemini computer use on Mac (2026-11-19) — Gemini app operates local apps/files/web in an isolated window; U.S. English, Plus/Pro/Ultra, Apple Silicon macOS 15+. Official: [Google blog](https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/).
- **Added:** Aion Instruct GA + Prompt API origin trial in Microsoft Edge (2026-11-19) — 2.3B open-weights on-device model replaces Phi-4-mini; experimental Decisions API preview. Official: [Microsoft Edge blog](https://blogs.windows.com/msedgedev/2026/11/19/hybrid-intelligence-on-the-web-introducing-aion-instruct-and-prompt-api-in-microsoft-edge/) (403s to curl; bot-block).
- **Added:** Kong Volcano (2026-11-19) — self-healing agent cloud for building/hosting agents and apps. Official: [Volcano blog](https://volcano.dev/blog/introducing-volcano-agent-cloud).

### Ranking slots
- No new ranking tools; video category still full (6 tools). Genie 4 ships inside listed Gemini API / AI Studio; Ideogram 4.6 is under listed Ideogram; GPT-Live is OpenAI's voice API (listed OpenAI Realtime API).

### Listing fixes
- Kling AI description updated: "now with native 4K and 10-bit HDR output" (verified from Kling API updates, Nov 19). Pricing notes unchanged.

### Scanned but not added
- Perplexity Context API (Nov 17–18; official blog blocked to fetch, launch date not pinned down), Cloudflare Clairic / Clairic-flash open weights (Nov 18; niche extraction models), NVIDIA Nemotron for Science / Nemotron 3.5 Super VL (Nov 20; science-focused), ServerOS self-hosted coding agents (niche), Google Stitch Loop (experimental, waitlist only), Grok 4.8 (limited beta; GA "1–2 weeks out" per reports), ChatGPT Live Dictation / ChatGPT for Accounting (not builder tooling), MyClaw 3.0, Sage S2.1 Flash, Snowflake Decision in AI_COMPLETE (preview, niche), Bolt holiday templates, OpenAI Responses API reasoning-prefix change (covered by GPT-6.2 entry), Phancy Phai-M1 (weights not yet out), Apple FastFrames (research).

### Shutdown / rename watch
- No shutdowns, renames or pricing changes among listed tools.

## 2026-11-23 (daily release scan, covering Nov 20–23)

### Releases feed
- **Added:** GLM-5.4 (2026-11-23) — Z.ai's first Loop Transformer flagship (750B scale, 28 GLM-5 layers looped twice), "Generalized Coding", new vision; GLM Coding Plan, ZCode, Z.ai Chat; API after safety evaluation, open weights planned. Official: [Z.ai blog](https://z.ai/blog/glm-5.4), [@Zai_org](https://x.com/Zai_org/status/2124805514722771349).
- **Added:** Vercel Audited ZDR on AI Gateway (2026-11-23) — independently audited zero-data-retention provider tier + team toggle; partners Baseten, Modal, Wafer; reports by Dec 8. Official: [Vercel blog](https://vercel.com/blog/introducing-audited-zdr-on-ai-gateway).
- **Added:** OpenRouter data-processing incidents (2026-11-22) — 3 providers off-boarded, 125 endpoints removed from ZDR eligibility; Together, Novita, Phala, Atlas Cloud posted notices. Official: [OpenRouter blog](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/).
- **Added:** Inkling 2 Mini (2026-11-20) — Thinking Machines open-weights looped MoE, 26.4B/3.4B active, ~20GB, laptop-runnable, DeepSWE v1.1 48.2%. Official: [Thinking Machines](https://thinkingmachines.ai/news/inkling-2-mini/).
- **Added:** Hy4 open weights (2026-11-20) — Tencent flagship 770B/49B active, 1M context, FP8 + GGUF, Tencent Hy License. Official: [Hugging Face](https://huggingface.co/tencent/Hy4), [@TencentHunyuan](https://x.com/TencentHunyuan/status/2123710690968191111).
- **Added:** Claude computer use beta on Team/Enterprise (2026-11-20). Official: [Claude release notes](https://support.claude.com/en/articles/12138966-release-notes).
- **Added:** Gemini API Tool Retrieval preview (2026-11-19; missed Nov 20) — deferred tool/MCP schema loading in the Interactions API, no extra charge. Official: [Google blog](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/), [Gemini API changelog](https://aistudio.google.com/docs/changelog).

### Ranking slots
- No new ranking tools; video category still full (6 tools), and no new video product warranted a slot. GLM-5.4 / Inkling 2 Mini / Hy4 are models, not new builder products.

### Listing fixes
- None needed. OpenRouter and Together AI listings unchanged (incident is a data-policy issue, not a shutdown/pricing change). ElevenLabs Scribe STT repriced Nov 17 ($0.20/hr batch, $0.22/hr realtime, third-party report) — listing note (Free 10k credits, Starter $6/mo) unaffected.

### Scanned but not added
- Grok 4.8 (still not GA; xAI release notes show 4.7 latest), Claude Code v2.1.329–330 (easel charts; incremental), Codex CLI 0.171.0 (GPT-6.2 already covered), ChatGPT Space for Plus (not builder tooling), Claude Mobile redesign, Google Pics on Nano Banana 2.1 / Gemini Notebook sites, Google semantic governance policies (preview), RadixArk DaisyRose-27B (niche), Omi CLI / T3 Code / Open Computer (small launches), Runway Praxis-1 (robotics), pi-H3 adapters, YandexGPT 4, Kling Image 4.0 marketing posts (already covered).

### Shutdown / rename watch
- No shutdowns, renames or pricing changes among listed tools.

## 2026-11-24 (daily release scan, covering Nov 23–24)

### Releases feed
- **Added:** SenseNova U1.6 (2026-11-24) — SenseTime open-weights unified image model; 8B open model gets native self-correction of text errors (UltraTextBench 86.04 → 92.28); ComfyUI, SenseNova Studio. Official: [SenseTime](https://www.sensetime.com/cn/news/sensenova-u1-6-open-source-20261124-1152).
- **Added:** Claude Ship (2026-11-23) — Code Review (GA) + PR Steward and Claude Approvals (beta), `/ship` in Claude Code; Team/Enterprise, GitHub repos. Official: [Claude](https://claude.com/resources/articles/introducing-claude-ship).
- **Added:** Canva MCP GA (2026-11-23) — no waitlist, new REST APIs (design/image generation), expanded CLI, service accounts. Official: [Canva newsroom](https://www.canva.com/newsroom/news/canva-mcp-update/).
- **Added:** Gemini API file slicing controls (2026-11-23) — request only pages/sheet ranges/media segments/layers, billed only for what's inspected; all Gemini 4 models; native Office/OpenDocument upload. Official: [Google blog](https://blog.google/innovation-and-ai/technology/developers-tools/file-slicing-controls/).
- **Added:** GPT-6.2 in ChatGPT's Chat tab (2026-11-23) — Plus/Pro/Business/Enterprise; Work and Codex models unchanged. Official: [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes).
- **Added:** Phonic-1.1 (2026-11-23) — speech-to-speech; tops Artificial Analysis S2S Index, τ-Voice 2.0 87.1%. Official: [Phonic blog](https://phonic.ai/blog/phonic-1-1).
- **Added:** qwen-audio-3.1-live (2026-11-23) — full-duplex realtime voice with task delegation + function calling; $0.000710/sec (Singapore). Official: [Alibaba Cloud docs](https://www.alibabacloud.com/help/en/model-studio/qwen-audio-3-1-live).
- **Added:** Ling-3.2-air (2026-11-23) — inclusionAI MIT open-weights multimodal MoE, 124B/5.5B active, SWE-bench Pro 58.28. Official: [Hugging Face](https://huggingface.co/inclusionAI/Ling-3.2-air).
- **Added:** Shirudo (2026-11-23) — OpenAI + Cisco open-source (BSD-2) eBPF runtime for live exploit shields on running Linux. Official: [OpenAI](https://openai.com/index/introducing-shirudo).

### Ranking slots
- No new ranking tools; video category still full (6 tools). Claude Ship ships inside already-listed Claude Code; Canva isn't a tracked category; new voice/LLM items are models from listed or niche vendors.

### Listing fixes
- None needed. v0 cut per-token rates for v0 Mini/Max/Max Fast around Nov 21 (third-party report); plan prices unchanged, so the listing note (Free plan; Plus $30/user/mo) stays accurate.

### Scanned but not added
- Kyutai AURA streaming avatars (Nov 20; non-commercial licenses), OpenAI OpenWorks (program, not a product), Sarvam-105B-1711 (niche), Qoder HungerG (undisclosed developer, free trial), Wiz Codex plugin, Google Search AI Mode Drive/Wallet connections, LongCat-Video-Avatar 1.6, XPENG WorldGPT (robotics), GitHub issue statuses/boards preview, Meta Muse Code (search results surfaced Aug 2026 coverage; not new), Kimi Code (repost of old launch), Gemini 4 Argon intro rate ends Nov 30 → $4/$20 Dec 1 (pricing note for API, listing unaffected).

### Shutdown / rename watch
- No shutdowns, renames or pricing changes among listed tools.

## 2026-11-25 (daily release scan, covering Nov 24–25)

### Releases feed
- **Added:** Mellum2.1 Instruct (2026-11-25) — JetBrains open 12B MoE (2.5B active) non-reasoning coding-agent model for sub-agents/tool loops; ~half the tokens of Thinking, near-equal SWE-bench Verified; Apache 2.0, GGUF + MTP head. Official: [JetBrains blog](https://blog.jetbrains.com/ai/2026/11/mellum2-1-instruct-is-out-bringing-faster-answers-for-coding-agents/).
- **Added:** SWE-2.1 (2026-11-24) — Cognition RL-on-Kimi-K3 coding model; Terminal-Bench 4.1 50.0 (SWE-2 24.2), FrontierCode 2.0 41.3; SWE-2.1 Ultrafast 10x via Cerebras; free for Devin Pro/Max/Teams for two weeks. Official: [Cognition blog](https://cognition.com/blog/swe-2-1), [@cognition](https://x.com/cognition/status/2125305349414523061).
- **Added:** Claude Skills over MCP (beta) + MCP Tasks/Elicitation GA (2026-11-24) — Claude and Claude Code, Pro/Max/Ultra, rolling out to Team/Enterprise; File Uploads soon. Official: [Claude](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more).
- **Added:** Google Workspace MCP servers + Workspace CLI GA (2026-11-24) — free Standard tier, Scaled tier billed from Apr 1, 2027; MCP required for agents from Feb 1, 2027. Official: [Workspace Updates](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html).
- **Added:** Claude install artifacts as apps on Mac/Windows (beta) + file transfers with connectors (beta) (2026-11-24). Official: [Claude release notes](https://support.claude.com/en/articles/12138966-release-notes).
- **Added:** MAGI-2 (2026-11-24) — Sand.ai 480B (~28B active) video model, 30s native 1080p/25fps with synced audio, 20 omni-references, editing; open source promised. Official: [Sand.ai blog](https://sand.ai/blog/magi-2/).
- **Added:** Niji 8 (2026-11-24) — Midjourney/Spellbrush anime model, faster/more coherent, new edit feature for consistent characters. Official: [Niji blog](https://nijijourney.com/blog/niji-8).
- **Added:** Ternary Bonsai 2.5 27B (2026-11-24) — PrismML 5.9 GB on-device model (Qwen3.8 27B base), SWE-bench Verified 75.6 (self-reported), Apache 2.0. Official: [PrismML](https://prismml.com/news/bonsai-2-5-27b).
- **Added:** Vercel MCP manages AI Gateway (2026-11-24) — virtual models, routing rules, budgets via agent. Official: [Vercel changelog](https://vercel.com/changelog/agents-can-now-manage-ai-gateway-through-vercel-mcp).

### Ranking slots
- No new ranking tools; video category still full (6 tools). MAGI-2 is a new model (via Sand.ai API / Higgsfield), not enough to displace a listed video tool yet; SWE-2.1 ships inside listed Devin Desktop/Devin; Niji 8 is under listed Midjourney.

### Listing fixes
- None needed. No pricing changes found for listed tools (Devin Desktop pricing unchanged; SWE-2.1 free promo is temporary). Gemini 4 Argon API rate rises to $4/$20 on Dec 1 (already noted Nov 24; listing unaffected).

### Scanned but not added
- Meta Muse Code (Nov 25 GMT Eight article recycles the Aug 5 launch; not new), YandexGPT 4 / DeepSeek-V4 on Bailian / Gemini 4 Argon global (recycled older news in search results), OpenAI Pando (internal Git backend write-up, not a product), OpenAI GPT-6 protein-design research, Anthropic Siren sandbox-escape eval + neuron interpretability research, Sakana Namazu Small (on-prem details due December), Taan V1 music model, Tencent OmniEVIE-4B (niche retrieval), Perplexity Monitor API Agent monitors (Nov 23; minor), llama.cpp MCP image/audio fix (prerelease), Replit in Microsoft 365 Copilot (announced, no launch date), Entire + Sarvam India forge (regional), Qoder HungerG (already skipped), AutoSteer for Claude Code (small third-party project), Exein Ray (firmware security, niche), Claude monthly recap out of beta (not builder tooling).

### Shutdown / rename watch
- No shutdowns, renames or pricing changes among listed tools. (Unlisted: Microsoft App Builder agent retiring — editing stops Dec 1; Vellum Personal Assistant Platform shut down; Readdy cut plan prices Nov 24.)

## 2026-11-26 (daily release scan, covering Nov 24–26)

### Releases feed
- **Added:** Ming-Image-0.2-Design (2026-11-25) — inclusionAI/Ant MIT open 6B design text-to-image model (UI drafts, posters, e-commerce), #1 open-weight on AA-Image-T2I v2.1 (preliminary). Official: [Hugging Face](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design).
- **Added:** Pax + Pydantic AI Harness beta (2026-11-25) — official Pydantic AI terminal coding agent (MIT, `pydantic-ai-pax` 0.75.0), plugin-first, `--agent`, any model. Official: [Pydantic](https://pydantic.dev/articles/pax-harness-beta).
- **Added:** Lovable ElevenLabs speech/music models + Automations on Enterprise (2026-11-25) — Eleven v3, Multilingual v2, Flash v2.5, Music v2 via Lovable AI gateway credits, no ElevenLabs key. Official: [Lovable changelog](https://docs.lovable.dev/changelog).
- **Added:** OpenClaw 2026.11.10 (2026-11-25) — Deep Research, Knowledge local Markdown vault, browser handoff. Official: [OpenClaw release notes](https://docs.openclaw.ai/releases/2026.11.10).
- **Added:** Amazon Transcribe Turbo public preview (2026-11-25) — ~14% lower English WER streaming, semantic turn-taking, runtime ASR hints. Official: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/11/transcribe-turbo-preview/).
- **Added:** Vercel Standard builds → usage-based billing for existing Pro teams (2026-11-25) — $0.014/build minute from usage credit. Official: [Vercel changelog](https://vercel.com/changelog/standard-builds-for-existing-pro-teams-have-moved-to-usage-based-billing).
- **Added:** MiniMax H3 Family (2026-11-24) — H3 / H3-Highspeed / H3-Lite video, H3-Image + Highspeed (4K <10s), partner H3 derivatives. Official: [MiniMax blog](https://www.minimax.cn/blog/minimax-h3-family).
- **Added:** Google Flow 15-second Omni Flash 1.2 clips + Omni Extend for subscribers (2026-11-24); Veo 3.1 Fast/Quality and Omni Flash 1.1 retire from Flow Dec 5. Official: [Flow Help](https://support.google.com/flow/answer/16352836?hl=en).
- Feed re-sorted newest-first (one Nov 19 Gemini Tool Retrieval entry had been out of order).

### Ranking slots
- No new ranking tools; video category still full (6 tools), no Sora gap. Pax is a new agent but too new/beta for a coding-agent slot (it ships under listed Pydantic AI); Ming-Image is an open model, not a hosted product.

### Listing fixes
- Google Veo (Flow) description updated to "Google's Flow filmmaking tool, powered by Gemini Omni Flash and Veo video models." (Flow now defaults to Omni Flash 1.2; Veo 3.1 Fast/Quality retire Dec 5). Pricing note (50 free daily credits; Google AI Pro/Ultra) re-verified on the Flow credits help page.
- Vercel listing (Free Hobby; Pro $20/mo) unaffected by the build-billing change. GitHub Copilot: code-review billing defaults to the organization from Dec 30 for unset Business/Enterprise orgs (GitHub changelog Nov 25) — plan prices unchanged, listing unaffected.

### Scanned but not added
- Gemini API CLI (trending on X, but launched Oct 19), Runway MCP in ChatGPT/Claude (launched May 27), Claude Opus 5.6 (unreleased; only routed sightings), Grok 4.6 (LiteLLM registry entry only), Codex CLI 0.172.0 / 0.174 alphas and Copilot CLI 1.0.116 (incremental), Sakana Namazu Small (on-prem details in Dec), Krafton Raon-1 Mini, SenseNova-RoboRSI-27B (robotics), Hy4 Flash on Fireworks (Hy4 flash already covered), OpenAI Private Inference pilot (small-customer preview), Claude Duet India expansion (regional), Anthropic Rust Messages API write-up (engineering post), Vercel Workflow SDK 5.8 (minor), Psychoscript, Meta AgentBox, Muse on Instagram, Taan V1, HungerG (already skipped), Mass Spec Skills for Antigravity (science niche).

### Shutdown / rename watch
- No shutdowns or renames among listed tools. Upcoming: Flow retires Veo 3.1 Fast/Quality + Omni Flash 1.1 on Dec 5 (listing adjusted).

## 2026-11-27 (daily release scan, covering Nov 25–27)

### Releases feed
- **Added:** GigaChat 4 open weights (2026-11-26): Sber's 708B/41B-active hybrid MoE under MIT, 1M context, instant and reasoning modes in one model, 71.26% on Terminal-Bench 2.0 (vendor-reported); the 37B-A4B sibling is non-commercial. Official: [Hugging Face](https://huggingface.co/ai-sage/GigaChat4-708B-A41B), [technical report](https://giga.chat/blog/en/posts/gigachat-4-tech-report) (dated Nov 26).
- **Added:** Hub by Icons8 (2026-11-26): open-source (Apache-2.0), self-hosted dispatcher for many Claude Code/Codex sessions, run from a browser or Telegram; experimental, with no per-action prompts; #1 on Product Hunt Nov 26. Official: [usehub.dev](https://usehub.dev/), [GitHub](https://github.com/icons8/hub).
- **Added:** ExtraOrbital (2026-11-26): CLI/MCP server that provisions DBs, storage, auth and an AI gateway key for agents and writes .env; Free to start, Pay-as-you-go $20/member/mo plus usage at cost. Official: [extraorbital.dev](https://extraorbital.dev/) (PH #3 Nov 26).
- **Added:** DeepL Aure v2 (2026-11-26): end-to-end speech-to-speech translation with 50% lower median delay than Aure (internal benchmark), 6 languages, in DeepL Voice and the DeepL API for Voice. Official: [DeepL press release](https://www.deepl.com/en/press-release/aure-v2).
- **Added:** OpenAI GPT-6.2 usage billing fix (2026-11-25): Astra hits plan limits about 40% faster and Sol about 25% faster; no retroactive charge, prices unchanged, one banked reset for Go/Plus/Pro/Business. Official: [@thsottiaux (Codex lead)](https://x.com/thsottiaux/status/2125784147889393806), [Codex resets help](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex).
- **Added:** Together AI Hurdle (2026-11-25): open-source (MIT) agent-eval framework that runs Claude Code and Codex on tasks against your API, docs, MCP server or skills. Official: [Together blog](https://www.together.ai/blog/introducing-hurdle-run-agent-evals-on-your-api-skills-and-docs) (timed out to curl; loads in fetch tools).

### Ranking slots
- No new ranking tools; the video category is still full (6 tools), with no Sora gap. Hub and ExtraOrbital are too new and experimental for a slot, and GigaChat 4 is an open model, not a hosted builder product.

### Listing fixes
- None needed. The OpenAI Codex listing (Plus $20/mo, Pro from $100/mo) is unaffected because plan prices are unchanged and only GPT-6.2 usage accounting changed. Railway Automations (promoted on X Nov 26) launched Nov 20 per Railway's changelog, so the listing is unchanged.

### Scanned but not added
- Microsoft MAI seven-model lineup (Spanish repost dated Nov 26; launched Nov 17 at Ignite, and MAI Code 2 is already covered); OpenAI combined Chat and Work usage meter (small Pro pilot, broader rollout in December); OpenAI Private Inference (already skipped Nov 26); Claude install-as-app (already added Nov 24); Lovable Cal.com/Ghost/Magento/Squarespace connectors + Claude Haiku 5.5 for app AI (Nov 26; minor); Tencent DFly2 speculative-decoding drafter (Nov 26; inference niche); Hy-MT3-30B-A3B GGUF (translation, minor); Qwen-Audio-3.1 dialect update (minor); Yandex AliceAI-Foundation-80B-A3B base (arXiv base checkpoint); inclusionAI LingSante-3.1 (medical research-only); Telos-Live-1 (preview); Solana Playground AI agent (chain-specific); QA.tech MCP, DeskFleet, Koed, Omi CLI (small launches); Together Link (launch date not pinned); Kimi research API credits; Anthropic Messages API Rust migration and GRH Lean proof (engineering/research); Treg People API (privacy concerns, not builder tooling); HungerG (reveal due Dec 1); Claude Opus 5.6 (still unreleased).

### Shutdown / rename watch
- No shutdowns, renames or plan-price changes among listed tools. Upcoming: Claude Sonnet 4.5 retires Nov 30 and GPT-5/o3 on Dec 11 (per Pydantic's deprecation notice; no listing names those models); Gemini 4 Argon API price rises Dec 1; Flow retires Veo 3.1 Fast/Quality Dec 5 (already handled).

## 2026-11-30 (daily release scan, covering Nov 27–30)

### Releases feed
- **Added:** Seed Audio 1.5 (2026-11-30): ByteDance Seed's audio creation model; generates dialogue, SFX, ambience and music from text + up to 6 reference audio clips + a reference video, 30+ language video dubbing, on-request multi-track separation, up to 6 minutes per generation with timestamp control; live on Dreamina with SeedTTS 3.0. Official: [ByteDance Seed blog](https://seed.bytedance.com/en/blog/introducing-seed-audio-1-5-audio-creation-for-professional-production).
- **Added:** AWS Quick + Kiro integration and shared license, preview (2026-11-30): Quick starts and steers multiple Kiro sessions on your computer from a task brief; each $20/mo Kiro seat adds 500 credits to a pool shared with Quick; us-east-1 and eu-central-1. Official: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-kiro-integration-shared-license/).
- **Added:** Replit Agent Browser + Gemini 4 Carbon in model selector (2026-11-27): Agent can browse/interact with websites during a task; new Overview; Core technical support moves to AI troubleshooting (engineers on Pro/Enterprise). Official: [Replit changelog](https://docs.replit.com/updates/2026/11/27/changelog).

### Ranking slots
- No new ranking tools; video category still full (6 tools). Seed Audio 1.5 is a Dreamina/ByteDance model, not a standalone builder product; Kiro integration is an enterprise preview.

### Listing fixes
- None needed. Replit's Core support change isn't a price change (Core $20/mo, Pro $100/mo unchanged per the changelog). Gemini 4 Carbon intro API pricing ($2/$10) ends today; standard $4/$20 from Dec 1 (Gemini API listing has no per-model prices).

### Scanned but not added
- Cursor cloud agents multiplayer via Slack/Teams/Jira/Linear/GitHub (feature confirmed in Cursor docs, but the Nov 27–28 date is only in third-party coverage; Cursor changelog/release notes don't show it yet); Cursor Projects multiplayer (Nov 10, already in feed); Skills over MCP / Tasks / Elicitation GA (Nov 24, already in feed); Kimi Code (recycled Jan 2026 news); Vidu Q4 Preview (launched Oct 7); Wan 3.0 (Aug 24); NVIDIA Nemotron-Labs-Image-30B-A3B (non-commercial research weights); Liquid d1.3-ultra (decision model, niche); Moeru Verre-26B-A3B preview (community fine-tune); LlamaIndex OCRia-nano-1 (niche OCR); LingSante-3.1 (medical, research-only); Antigravity CLI 1.5.19/1.5.20, Qwen Code v0.29.0/0.29.1, Copilot CLI 1.0.118 previews, Devin Nov 27 notes, Lovable Nov 27 changelog (incremental); Viddo MCP server, Semrush API (minor).

### Shutdown / rename watch
- No shutdowns, renames or plan-price changes among listed tools. Upcoming: Gemini 4 Carbon API price doubles Dec 1; Flow retires Veo 3.1 Fast/Quality Dec 5; GPT-5/o3 retire Dec 11.

## 2026-12-01 (daily release scan, covering Nov 30–Dec 1)

### Releases feed
- **Added:** Step 5 (2026-12-01): StepFun's flagship agentic model, GA via API; text/image/video in, 1M context, 64K output, five reasoning-effort levels, $1.00/$2.70 per MTok ($0.10 cached), weights not released. HungerG (stealth model on Qoder/OpenCode) was an early Step 5. Official: [StepFun docs](https://platform.stepfun.ai/docs/en/guides/models/step-5), [pricing](https://platform.stepfun.ai/docs/en/guides/pricing/details).
- **Added:** Cursor is now Grok Build (2026-11-30): Cursor app becomes the Grok Build desktop app (rewritten Agents Window, open beta); Grok Build TUI gets Cursor's harness + third-party models; @Cursor → @Build from Dec 7. Official: [Grok news](https://grok.com/news/cursor-is-now-grok-build).
- **Added:** Codex Cloud browser + desktop (2026-11-30): Codex builds/tests features and reproduces bugs in a cloud browser/desktop, private preview links, SSH; Plus/Pro/Business. Official: [@OpenAIDevs](https://x.com/OpenAIDevs/status/2127535412822659537), [Cloud environments docs](https://learn.chatgpt.com/docs/environments/cloud-environments.md).
- **Added:** New AWS Amplify (2026-11-30): hosting + serverless Postgres + auth + Data API in one service, agent-first deploys; Basic $0, flat-rate from $20/mo. Official: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/), [AWS News Blog](https://aws.amazon.com/blogs/aws/aws-builds-new-paths-from-idea-to-app-for-developers/).
- **Added:** Shared Kiro Crew (2026-11-30): team-shared agent crew with shared memory/skills/schedules, own identity and budget; Kiro memory sync GA. Official: [About Amazon](https://www.aboutamazon.com/news/aws/kiro-crew-shared-ai-agent-enterprise).
- **Added:** Bolt Forge research preview ended (2026-11-30): Forge removed from Pro (Standard/Max remain), kept for existing $9 Lite subscribers; Lite closed to new subscribers. Official: [Bolt release notes](https://support.bolt.new/release-notes).

### Ranking slots
- No new ranking tools; video category still full (6 tools). Amplify is a re-launch of an existing AWS service (Deployment category stays as is); Step 5 is a model, not a builder product.

### Listing fixes
- **Rename:** Cursor → "Grok Build (formerly Cursor)" (same pattern as Devin Desktop/Windsurf). Slug `cursor` kept so URLs/comparisons don't break; url → https://grok.com/build; verifiedSource → https://grok.com/pricing (cursor.com/pricing now 308-redirects there); description updated; coding-category intro and the two guide quotes in src/lib/guides.js updated to match. Pricing (Free; Plus $8; Premium $30; Super $100; Ultra $200; Teams from $30/seat) re-verified on grok.com/pricing and Grok Help — unchanged.
- Bolt.new listing (Free; Pro $25/mo) unaffected by the Forge change. Codex listing unaffected.

### Scanned but not added
- Mistral Clipstral multimodal embedding (1.24B open weights, niche), Ai2 Olmicro (small research models), T-Tech T-Decision-1, YandexGPT 3 Lite (regional), NVIDIA Nemotron 4 Super / Nemotron 3.5 Decision (announced, ship early 2027 / mid-Dec), Pervaziv Cortex Code 2.5 (small vendor), Copilot for JetBrains automation update (incremental), Antigravity v2.37.0 quota warning (minor), Hy3D 3.6 (3D niche), Anthropic lattice-crypto papers (research), Claude install-as-app (already added Nov 24), Gemini 4 Neon in Copilot (Nov 18, already covered), Project C2 (limited preview), Claude Opus 5.6 (still unreleased).

### Shutdown / rename watch
- Cursor renamed to Grok Build (handled). HungerG retired Nov 30 (became Step 5). Upcoming: Flow retires Veo 3.1 Fast/Quality Dec 5; @Cursor → @Build Dec 7; GPT-5/o3 retire Dec 11.

## 2026-12-02 (daily release scan, covering Dec 1–2)

### Releases feed
- **Added:** Amazon Ergo (2026-12-01): open-weights agentic/coding model, 1.1T MoE (55B active), 1M context, 128K output; Bedrock $1/$3 per MTok ($0.03 cached), 400+ tok/s on Trainium3; free Amazon Ergo Open-Weights License (commercial OK); Preview in Kiro (1.2x credits). Official: [About Amazon](https://www.aboutamazon.com/amazon-ergo), [AWS News Blog](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/), [Kiro changelog](https://kiro.dev/changelog/).
- **Added:** GLM-5.4 API open (2026-12-01, 9:09 PM Arizona time): now on the Z.ai API Platform and partners (incl. Vercel AI Gateway), same price as GLM-5.3 ($1.40/$4.40, $0.26 cached); weights still not released. Official: [@Zai_org](https://x.com/Zai_org/status/2127978422441767192), [Z.ai docs](https://docs.z.ai/guides/llm/glm-5.4), [pricing](https://docs.z.ai/guides/overview/pricing).
- **Added:** Claude Managed Agents for Amazon Bedrock, preview (2026-12-01): AWS-operated, IAM/CloudTrail/CloudWatch, 14 Regions, no extra charge beyond model + AWS resources. Official: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/), [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview).
- **Added:** OpenAI GPT-6.2 Cyber (2026-12-01): early access for eligible customers via API, Codex and Bedrock; GPT-6 Cyber/Sol/Luna on Bedrock via Daybreak; up to $25M AWS credits. Official: [OpenAI](https://openai.com/index/openai-aws-reinvent-2026/), [@OpenAI](https://x.com/OpenAI/status/2127923202923860274).
- **Added:** Qoder 0.6.1 QBot + Forge (2026-12-01): always-on cloud AI team, staged multi-agent Forge (beta), Cursor import. Official: [Qoder changelog](https://changelog.qoder.com/app).
- **Added:** Kiro reviewer preview (2026-12-01): pre-PR code review in Kiro IDE/CLI + GitHub Action; paid plans, Sonnet 5.5, 10 reviews/day. Official: [Kiro changelog](https://kiro.dev/changelog/).
- **Added:** Netlify visual edits on previews → Agent Runners (2026-12-01). Official: [Netlify changelog](https://www.netlify.com/changelog/).
- **Added:** Vercel CI for public GitHub repos + Security Review Deep Scans (2026-12-01). Official: [Vercel changelog](https://vercel.com/changelog).
- **Added:** Gemini API 2.5 Pro/Flash retired with auto-routing to 3.8 Flash / 3.5 Flash-Lite; Gemini 4 Carbon/Argon now $4/$20 standard (2026-12-01). Official: [Gemini API release notes](https://aistudio.google.com/docs/changelog).
- **Added:** Runway Unlimited → Max migration (from 2026-12-01): Max $95/mo, 9,500 credits, 3 free renewals, annual refunds. Official: [Runway Help](https://help.runwayml.com/hc/en-us/articles/52068047744019-Unlimited-plan-is-switching-to-Max).

### Ranking slots
- No new ranking tools; video category still full (6 tools). Ergo and GLM-5.4 are models (covered by Bedrock/OpenRouter-style API listings, not builder products); Qoder and Kiro are notable but not added this run (coding category has 9 entries; no clear gap).

### Listing fixes
- None needed. Runway listing (Free 125 one-time credits; Standard $15/mo, $12 billed annually) re-verified on runway.com/pricing — the Unlimited→Max change only affects legacy Unlimited subscribers. Google Gemini API listing has no per-model prices, so the 2.5 retirement/Carbon pricing needs no change. Netlify, Vercel, Claude Code pricing notes unchanged (third-party tracker also shows Claude Code Pro $20/$17 annual, Max $100, Ultra $200, matching our listing).

### Scanned but not added
- Meta Muse Code + Muse Spark 1.2 (third-party "today" coverage on Dec 2, but Meta's official blog dates the launch Aug 5, 2026 — stale); GPT-6.1 Terra (Oct 26, already in feed; recycled coverage); Claude for Apple Watch (Dec 1, consumer); ByteDance TRAE Bao 2.0 (China-region gray rollout); Amazon Bedrock Gateway + smart routing and AWS Greenlight (gated/limited preview, enterprise); n8n self-healing workflows (preview), Lovable Kustom payments/Cal.com per-user connections (minor); Vercel GLM 5.4/Ergo on AI Gateway (covered by the model entries); GitHub org model-targeting rules deprecation (enterprise admin); Copilot CLI 1.0.118 (incremental); CellGemma (biology), DR Tulu 2, T-Decision-1, InfiX-V1, IBM Granite Docling V2, Qwen-Audio-3.1-Live, Liquid d1.3-ultra on OpenRouter Decisions API (research/niche); ChatGPT event/movie search and gift cards (consumer); Seed Audio 1.5 on Pika (already added Nov 30); Google DeepMind MultiVerse benchmark (research). re:Invent Data & AI keynote is today at 9:30 AM Arizona time, after this scan — tomorrow's run should check it.

### Shutdown / rename watch
- No shutdowns, renames or listed-plan price changes among listed tools. Gemini 2.5 Pro/Flash retired on the Gemini API (auto-routed); Claude Sonnet 4.5 retired on the Claude API Nov 30; Runway Unlimited plan retiring (legacy only). Upcoming: Flow retires Veo 3.1 Fast/Quality Dec 5 (already handled); @Cursor → @Build Dec 7; GPT-5/o3 retire Dec 11.

## 2026-12-03 (daily release scan, covering Dec 2–3)

### Releases feed
- **Added:** OpenAI keeps models in Grok Build (2026-12-02): new SpaceX agreement reverses the planned Cursor cutoff; Astra access to expand to more developers/businesses. Official: [OpenAI (Dec 2 update)](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/).
- **Added:** Gemini 4 Live + Gemini 4 Live Translate (2026-12-02): 3x+ faster first audio vs 3.8 Live, optional high thinking, 2,000+ voices, custom voice replication, proactive video; Live Translate 70+ languages; preview in AI Studio / Live API / Antigravity; gemini-4-live $0.75/$4.50 per MTok text ($3/$12 audio), free tier. Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/), [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing).
- **Added:** Fish Audio S3 Pro (2026-12-02): flagship TTS for voice agents, ~40 ms median TTFA, 68 languages, $15/M UTF-8 bytes, free s3-pro-free. Official: [Fish Audio blog](https://fish.audio/blog/fish-audio-s3-pro/), [docs](https://docs.fish.audio/developer-guide/models-pricing/models/s3-pro).
- **Added:** Recursive Flint 1.1 (2026-12-02): open-weight 39.8B/2.5B-active coding-agent MoE, 262K context, 76.6% SWE-bench Verified, free on Vercel AI Gateway. Official: [Hugging Face](https://huggingface.co/RecursiveSI/flint-v1.1), [Vercel changelog](https://vercel.com/changelog/flint-v1-1-now-available-on-ai-gateway-for-free).
- **Added:** AWS agent-ready data (2026-12-02): Aurora PostgreSQL database branching (preview), Athena powered by DuckDB (preview), AWS Context GA (free context graphs; works with Claude Code/Kiro/AgentCore). Official: [AWS News Blog](https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/).
- **Added:** Mistral output marking + detection (2026-12-02): watermarking + C2PA metadata, default-on in Vibe, opt-in in Studio/API, detection API. Official: [Mistral news](https://mistral.ai/news/content-authenticity/).

### Ranking slots
- No new ranking tools; video category still full (6 tools). Fish Audio is a possible future voice-category candidate (voice has 7) but not added without full plan/pricing verification. Gemini 4 Live sits under the listed Google Gemini API.

### Listing fixes
- None needed. Grok Build listing (Premium+ for third-party models at API list price) stays accurate after the OpenAI deal; pricing unchanged.

### Scanned but not added
- Claude on premises via AWS AI Factories (Dec 2, enterprise/data-center); Devin in AWS Transform (Dec 2, enterprise legacy modernization); MolmoWeb 2 (Ai2 open web-agent research models); ChatGPT dots to Plus worldwide + Salesforce plugin (consumer/enterprise); AWS Ops Agent code-change risk analysis GA, AWS Assurance (enterprise ops/compliance); Fish Audio Transcribe 2, Qwen-Audio-3.1-Live, Granite Docling V2, TabPFN-4 (niche/already scanned); Mistral Crashtral (physics model, niche); Cloudflare acquires Varlock (acquisition); SiteGround MCP (small host feature); GitHub Copilot per-model token billing API (admin); Claude Code 2.1.335 / Codex 0.175.0 alpha (incremental); Lovable November recap (already-covered features); Kling × Dolby Vision partnership (Dec 1, no new model); Claude Ship (Nov 23) and MAGI-2 (Nov 24) already in feed. Supabase Launch Week 16 runs Dec 7–11 — check then.

### Shutdown / rename watch
- No shutdowns, renames or listed-plan price changes among listed tools. OpenAI→Grok Build cutoff cancelled. Upcoming: Flow retires Veo 3.1 Fast/Quality Dec 5; @Cursor → @Build Dec 7; GPT-5/o3 retire Dec 11; Fish Audio Transcribe 1 retires Dec 31.

## 2026-12-04 (daily release scan, covering Dec 3–4)

### Releases feed
- **Added:** MiniMax M4 (2026-12-03, 8:15 AM Arizona time): natively multimodal MoE, 2.74T total / 66B active, 1M context, MSA2 sparse attention + SSD-offloaded KV cache; API `MiniMax-M4` $0.80/$3.10 per MTok ($0.05 cached); on Vercel AI Gateway; open weights "within the next few weeks" (not released). Official: [MiniMax blog](https://www.minimax.io/blog/m4), [pricing](https://platform.minimax.io/docs/pricing/overview), [@MiniMax_AI](https://x.com/MiniMax_AI/status/2128508504067436763).
- **Added:** Qwen4-35B-A3B (2026-12-03, 7:06 PM Arizona time): first open-weight Qwen4 model, Apache 2.0, multimodal MoE (35B total, ~3B active + n-gram embeddings), native 1M context, reasoning_effort levels, single-GPU when quantized. Official: [Hugging Face model card](https://huggingface.co/Qwen/Qwen4-35B-A3B), [@Alibaba_Qwen](https://x.com/Alibaba_Qwen/status/2128672205282435077), [HF blog](https://huggingface.co/blog/qwen4).
- **Added:** FLUX 3.1 Image (2026-12-03): 1 MP in ~3 s up to 4K/16 MP, 10 references, masks, 32 bounding boxes, web grounding; $0.015 fast / $0.030 quality per 1 MP, 50% off Dec 3–17, 25% off Dec 17–31. Official: [BFL blog](https://bfl.ai/blog/flux-3-1), [release notes](https://docs.bfl.ai/release-notes).
- **Added:** MAI Transcribe 2.5 (2026-12-03): 23% lower WER vs MAI Transcribe 2, better diarization, 10,000 keywords, 65 languages, $0.10/audio hour; Foundry, OpenRouter, Vercel. Official: [Microsoft AI](https://microsoft.ai/news/mai-transcribe-2-5/).
- **Added:** Codex CLI 0.174.0 (2026-12-03, 7:05 PM Arizona time): Cloud chats from the terminal (`codex --cloud`), Agent Command Center, /diff side panel, gateway setup. Official: [GitHub release](https://github.com/openai/codex/releases/tag/rust-v0.174.0).
- **Added:** Ideogram CLI (2026-12-03, 11:44 AM Arizona time): Apache-2.0 CLI for Claude Code/Codex/Cursor covering all Ideogram API endpoints + partner models; plan credits or pay-as-you-go API. Official: [Ideogram](https://ideogram.ai/features/cli/), [@ideogram_ai](https://x.com/ideogram_ai/status/2128564756680229170).
- **Added:** Gemini API mid-conversation system instructions + tool changes (2026-12-03, public preview, Interactions API v1beta, all Gemini 4 models, no extra fee). Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-api-mid-conversation-updates/).
- **Added:** Salesforce SOV-Omni-1-Mini (2026-12-03): open-weight (Apache 2.0) speech understanding/reasoning model for voice agents on a Gemma 4 31B backbone. Official: [Hugging Face blog (Salesforce)](https://huggingface.co/blog/salesforce-sovereign-intelligence/sov-omni-1-mini).
- **Added:** Claude Platform Terraform provider, beta (2026-12-03). Official: [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview).

### Ranking slots
- No new ranking tools; video category still full (6 tools). MiniMax M4 and Qwen4-35B-A3B are models (covered by API/OpenRouter-style listings), not builder products.

### Listing fixes
- None needed. Black Forest Labs FLUX listing (pay-per-image API, no subscription) still accurate with FLUX 3.1. Ideogram listing (Free 30 credits/week; Plus $20/mo, $15 annual) re-verified on docs.ideogram.ai — unchanged; the CLI is free to install.

### Scanned but not added
- Ai2 Molmo 3 (3D vision-language research), Google MedGemma 2 (health), NVIDIA Alpamayo 2 Edge for robotics, Mistral Crashtral (already skipped Dec 3), OpenEuroLLM Prelude 9B (base model only, no chat), LangSmith Engine Goals, Superlogical Rex terminal (small vendor), Claude Code 2.1.335/2.1.336 (incremental/enterprise admin), OpenAI API health alerts (minor), Vercel faster build init/CDN cache bypass (minor), Kimi Code "launch" articles (recycled Jan 2026 news; only canary CLI builds this week), DeepSeek risk policy / DeepInfer Ascend code (policy/infra), Meta Muse Charm (consumer device). Supabase Launch Week 16 is Dec 7–11 — check then.

### Shutdown / rename watch
- No shutdowns, renames or listed-plan price changes among listed tools. Upcoming: Flow retires Veo 3.1 Fast/Quality Dec 5; @Cursor → @Build Dec 7; GPT-5/o3 retire Dec 11; FLUX 3.1 launch discount steps down Dec 17.

## 2026-12-07 (daily release scan, covering Dec 5–7; quiet weekend)

### Releases feed
- **Added:** Anything shutdown (2026-12-06): signups closed; editor off Dec 11; hosting off Jan 4; unexported projects deleted Mar 4, 2027; export or move to Replit at anything.com/migrate. Official: [Anything docs — Anything is closing](https://www.anything.com/docs/closure) (reported by TechCrunch Dec 6).
- **Added:** MagicPath Juice-1 (2026-12-04): 27B "design taste" model that turns a brief into a finished HTML page with generated images; app at tryjuice.ai, prepaid pay-as-you-go API, MCP server + skill for Claude Code/Codex. Official: [Juice docs quick start](https://tryjuice.ai/platform/docs/quick-start).
- **Added:** Copilot code review dependency vulnerability + license compliance scans (2026-12-03, public preview, off by default, Pro/Pro+/Max/Business/Enterprise, extra AI credits). Official: [GitHub Changelog](https://blog.github.com/changelog/2026-12-03-copilot-code-review-dependency-scans/).

### Ranking slots
- **Removed:** Anything (formerly Create), #7 in App Builders, because it is shutting down (editor off Dec 11). App Builders now has 6 tools. Added redirects /tool/create(/) → /category/app-builders/ in vercel.json. The new /best/ai-app-builder-for-mobile-apps/ guide (PR #6, merged Dec 6) picked Anything, so it now picks Google AI Studio (listing: "prompt-to-app full-stack web and Android apps"). Note: my first push (222fafc) broke the build on that guide; fixed in the follow-up commit. No replacement added yet; a possible candidate for a later run is a verified app builder (e.g. Juice is design-only, so it doesn't fit).
- Video category still full (6 tools).

### Listing fixes
- None beyond the Anything removal. Grok Build: the @Cursor → @Build mention switch takes effect today (Dec 7) in Slack/GitHub/Linear/Jira; the listing doesn't mention @Cursor, so no change needed.

### Scanned but not added
- Supabase Launch Week 16 Day 1 (Dec 7): supabase-swift v3 alpha reported by third parties but not yet on supabase.com/blog when checked — check again tomorrow. Black Falcon (anonymous #1 video model on Higgsfield Arena, rumored Wan 4.0, unconfirmed). Chronos-3 (Amazon time-series), MiniCPM5-15B-A2.5B (edge model), FLUNG 8B (BFL research-only), YandexGPT 4, Xing4.1-Preview, GLM-5.4 on Bedrock/BytePlus (distribution only), Copilot server-to-server auth GA (enterprise), Claude Code 2.1.334–2.1.337 (incremental), Claude for Apple Watch (consumer). Opus 5.5 and Mistral Vibe Desktop headlines were recycled older news (Sep 22 / Nov 17).

### Shutdown / rename watch
- **Shutdown:** Anything (handled above). Upcoming: Anything editor off Dec 11 / hosting off Jan 4; GPT-5/o3 retire Dec 11; FLUX 3.1 launch discount steps down Dec 17; Fish Audio Transcribe 1 retires Dec 31.

## 2026-12-08 (daily release scan, covering Dec 6–8)

### Releases feed
- **Added:** v0 CMS beta (2026-12-08): git-based CMS tab next to the preview; content stored as Markdown in the repo, saves committed and pushed to a working branch; `npx v0-cms start` locally. Official: [v0 docs](https://v0.app/docs/cms), [@v0](https://x.com/v0/status/2130276389123428529).
- **Added:** Grok Build multiplayer Cloud Agents (2026-12-07): teammates steer a running agent from Slack/Teams/Linear/Jira/GitHub; team-owned service accounts, per-user auth/attribution/billing; Team Followups setting. Official: [changelog](https://cursor.com/changelog/multiplayer-slack), [@build](https://x.com/build/status/2130018821020987417).
- **Added:** Codex Capture plugin (2026-12-07): screenshots, before/after pairs and captioned video walkthroughs of your running app, attachable to GitHub PRs / GitLab MRs. Official: [OpenAI Help Center](https://help.openai.com/en/articles/20001731-capturing-screenshots-and-videos-in-codex), [@OpenAIDevs](https://x.com/OpenAIDevs/status/2130036423755780118).
- **Added:** Alibaba HappyWan (2026-12-07): up to 45 s video in one pass, up to 70 references, editing + extension; Model Studio per-second API (international $0.05/$0.10/$0.20 per s at 480P/720P/1080P); day-one in Runway and Pika (listed tools). Official: [Alibaba Cloud Model Studio](https://www.alibabacloud.com/help/en/model-studio/happywan).
- **Added:** Cohere Transcribe 2 + Transcribe 2 Nano (2026-12-07): Apache 2.0 open-weight ASR (2B / 450M), 14 languages, word timestamps, language detection; OpenRouter $0.000025/s and $0.00000833/s. Official: [Cohere blog](https://cohere.com/blog/transcribe-2).
- **Added:** Devin Red Teaming (2026-12-07): GA in Devin Security; agent swarm attacks verified live systems, proves findings, opens fix PRs; one free full assessment per org through Jan 2027. Official: [Devin blog](https://devin.ai/blog/red-teaming).
- **Added:** Supabase Storage Versioning, public alpha (2026-12-07, Launch Week 16 Day 1): bucket versioning + restore in dashboard/supabase-js 2.116.0+, lifecycle rules; no extra fee beyond storage. Official: [Supabase blog](https://supabase.com/blog/storage-versioning).

### Ranking slots
- No new ranking tools. App Builders still has 6 tools (open 7th slot after Anything); no verified, clearly deserving replacement found this run. Video category still full (6); HappyWan is a model available through listed Runway/Pika, not a new product slot. Voice has 7; Cohere Transcribe 2 is a model, not a builder product.

### Listing fixes
- None needed. Re-verified: v0 (Free; Plus $30/user/mo; a Business $100/user/mo tier also exists) on v0.app/pricing; Supabase (Free; Pro $25/mo) on supabase.com/pricing; Grok Build (Free, Plus $8, Super $100, Ultra $200) on grok.com/pricing. Grok Build listing doesn't reference @Cursor mentions, so the multiplayer change needs no listing edit. Anything closure page still live (anything.com/docs/closure, 200).

### Scanned but not added
- Kimi-K2.7-Code (third-party "Dec 6 open-sourced" coverage, but the Hugging Face repo dates to June 11, 2026 — recycled); Kimi Code desktop embedded browser (Dec 8, China-first minor feature); Ling-3.2-flash open weights on Hugging Face (Dec 6 evening Arizona time; model announced Nov 5 and skipped then); GitHub Copilot Fusion deep-dive blog (Dec 7; Fusion GA already in feed Oct 28); Claude Projects beta on Team/Enterprise (no publish date on the official article; Team orgs default-on Dec 9 — recheck); Claude QuickBooks connector (Dec 8, business/consumer); Claude Code 2.1.339 (incremental, Haiku 5.5 on Bedrock/Vertex/Foundry); Vercel screen-relay Sandbox desktop streaming (Dec 7) and Workflow SDK rate limits (Dec 8) (minor); Tinsel Alpha stealth model on AI Gateway (Dec 4, stealth); Gemini 4 Carbon/Argon price doubling (already in feed Dec 1); Mistral Clipstral (Nov 30, already skipped); Replit making Gemini 4 Neon its default model (company usage, not a product change); Nvidia/Microsoft/OpenAI/Notion context-interoperability consortium (no product yet); Google A2UI 1.0 (protocol; no official date verified); OpenAI Poincaré claim (research); Spirit v1.8 (robotics). Supabase LW16 Day 2 (Dec 8) still sealed when checked — check tomorrow. X reads hit a shared rate limit (429) late in the scan; official pages were used to verify.

### Shutdown / rename watch
- No new shutdowns, renames or listed-plan price changes. Upcoming: Anything editor off Dec 11 / hosting off Jan 4; GPT-5/o3 retire Dec 11 (no listing references them); Claude Projects default-on for Team orgs Dec 9; FLUX 3.1 launch discount steps down Dec 17; Fish Audio Transcribe 1 retires Dec 31; Devin Red Teaming free assessment offer ends Jan 2027.

## 2026-12-09 (daily release scan, covering Dec 7–9)

### Releases feed
- **Added:** Nano Banana 3 (2026-12-08): Google's most precise image model; object isolation/editing, editable layers, transparent backgrounds, hex color + font control, layered SVG output, upscaling to 8K; Gemini app, Flow, AI Studio, Figma; Gemini API GA on paid tier only (no free tier), same per-image price as Nano Banana 2.1 ($0.0336 1K / $0.113 4K / $0.3402 8K). Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/), [Gemini API release notes](https://ai.google.dev/gemini-api/docs/changelog) (Dec 8) and pricing page, [@GoogleAIStudio](https://x.com/GoogleAIStudio/status/2130348356534739312).
- **Added:** Meta Muse Ember 1.1 (2026-12-08): smallest Muse model update; AA Intelligence Index 40.8 vs 36.1 at about half the cost per task; muse-ember-1.1 on Meta Model API / Muse Code, free for its first week (Dec 8–15 per @MetaforDevs), then $0.07/$0.35 per MTok, no long-prompt premium, 1M context. Official: [Meta AI Research blog](https://research.meta.ai/blog/muse-ember-1-1), [@MetaforDevs](https://x.com/MetaforDevs/status/2130333131844784360).
- **Added:** Hermes Agent 1.0 "The Olympus Release" (2026-12-08): out of beta; redesigned Desktop/Webapp, auto-discovered Hermes Cloud machines, opt-in local-computer control for remote agents, start at login, MCP control screen, 2,900+ plugins. Official: [GitHub release v1.0.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0).
- **Added:** ElevenAgents Memory (private beta) and Routines (public beta) (2026-12-08). Official: [ElevenLabs blog](https://elevenlabs.io/blog/memory-and-routines), [@ElevenLabs](https://x.com/ElevenLabs/status/2130331291375816761).
- **Added:** Supabase Launch Week 16 Day 2: scoped access for Supabase MCP, public alpha (2026-12-08): per-project and per-role OAuth scoping, elicitation prompts before destructive SQL / paid resources, secrets entered in the dashboard. Official: [Supabase blog](https://supabase.com/blog/scoped-access-for-supabase-mcp), [@supabase](https://x.com/supabase/status/2130333127989936337).

### Ranking slots
- No ranking changes. App Builders still has 6 tools (open 7th slot after Anything); no verified, clearly deserving replacement found this run. Video still full (6). Nano Banana 3 is a new model inside the listed "Nano Banana (Gemini)" tool (#3 Image), so no new slot; listing description/pricing still accurate.

### Listing fixes
- None needed. Re-verified: Nano Banana (Gemini) consumer plans (Free; Google AI Plus $4.99/mo; AI Pro $19.99/mo) on gemini.google/subscriptions; ElevenLabs (Free 10k credits/mo; Starter $6/mo) on elevenlabs.io/pricing. Anything closure page still live (200).

### Scanned but not added
- Supabase LW16 Day 3 (Dec 9) still sealed when checked ~7:15 AM Arizona — check tomorrow (Days 4–5 Dec 10–11). Ideogram teased an announcement "tomorrow at noon ET" (Dec 9, 10 AM Arizona; not out yet) — check tomorrow. GitHub "Copilot Day" livestream (upcoming; Fusion GA already in feed Oct 28; Fusion Max Terminal-Bench-Science claim is a benchmark post). Google AI Studio Managed Agents Dashboard (Dec 8, Gemini API release notes; minor). Lovable Dec 7 changelog (CAPTCHA for built-in backend, shared custom MCP servers, own-credentials Sign in with Apple; minor). Replit Work IQ (Dec 8, enterprise-only Microsoft 365 context). Vapi MCP server in Claude/ChatGPT/Codex directories (blog dated Dec 2, outside window). Vercel changelog: Speed Insights custom monitors, Toolbar custom commands (minor), Nano Banana 3 / Muse Ember 1.1 on AI Gateway (distribution). Convex Agent component beta, Mastra static IPs + Gateway budgets, Pydantic AI 2.78 Hatchet durability, AI SDK model capabilities lookup, Framer shared skills (minor). MiniMax Code harness open-sourced + efficiency report (Dec 9; research/harness, M4 already in feed). Codex CLI 0.175.0, Claude Code 2.1.340, Copilot CLI 1.0.124, OpenCode 2.4.6 (incremental). Kling Image 4.0 on Comfy Router (distribution). Gemini artist-made styles (consumer). Claude QuickBooks connector (Dec 8, business). Sakana AutoSim, HarnessTax, BenchCAD 2.1 (research/benchmarks). GPT-6.3 codenames in Amp CLI (rumor, no OpenAI announcement). Claude Projects Team default-on: the official help article now says it starts turning on by default **December 17, 2026** (moved from Dec 9) — nothing to add today; recheck Dec 17.

### Shutdown / rename watch
- No new shutdowns, renames or listed-plan price changes. Upcoming: Anything editor off Dec 11 / hosting off Jan 4; GPT-5/o3 retire Dec 11 (no listing references them); Muse Ember 1.1 free week ends Dec 15; Claude Projects default-on for Team orgs Dec 17 (moved from Dec 9); FLUX 3.1 launch discount steps down Dec 17; Fish Audio Transcribe 1 retires Dec 31; Devin Red Teaming free assessment offer ends Jan 2027.

## 2026-12-10 (daily release scan, covering Dec 8–10)

### Releases feed
- **Added:** Midjourney V9 (2026-12-09): new default model on web and Discord; prompts up to 4x longer than V8.2, better text/typography and fine detail, Thinking mode (`--thinking`), 4K upscaler replacing the 2K Subtle/Creative upscalers, `--tile x`/`--tile y`, live previews as you type; edits still use the (updated) V8.2 Edit Model; past subscribers get 25 free V9 images. Official: [Midjourney docs — Version](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version), [@midjourney](https://x.com/midjourney/status/2130759354194518145).
- **Added:** Ideogram 4.6 Dev (2026-12-09; this was the "noon ET" announcement teased Dec 8): first open-weights Ideogram model, 9.3B diffusion, precise instruction editing + text-to-image, natural-language or JSON prompts; Hugging Face weights bf16/fp8/nf4 (fits one 24 GB GPU); free commercial use for businesses under $1M/yr revenue. Official: [Ideogram 4.6 Dev](https://ideogram.ai/models/4.6-dev/), [@ideogram_ai](https://x.com/ideogram_ai/status/2130708995627507861).
- **Added:** FLUX 3.1 Video (2026-12-09): one endpoint for text/start-frame/Omni Reference (up to 8 images, clips, audio) video with synced audio plus prompt-based clip editing; #1 on Design Arena reference-to-video; Quality T/I2V HD $0.12/s list, 50% off until Dec 23. Official: [BFL blog](https://bfl.ai/blog/flux-3-1-video), [BFL pricing](https://bfl.ai/pricing), [docs](https://docs.bfl.ml/flux_3_1/flux31_video_overview).
- **Added:** Google AI Ultra plan in third-party coding agents, 30-day pilot (2026-12-09): Amp, fx from Vercel, Hermes Agent, omp, OpenClaw, OpenCode, Pi get Gemini 4 Neon/Carbon/Hydrogen + 3.5 Flash-Lite on a separate monthly allowance; personal @gmail.com Ultra accounts only; through Jan 9, 2027. Official: [Google blog](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/), [@GoogleAIStudio](https://x.com/GoogleAIStudio/status/2130793188353085868).
- **Added:** Claude async tools GA in the Messages API (2026-12-09; also in Claude Managed Agents public beta): agents keep working while long tool calls run; Opus 4.8+. Official: [Claude article](https://claude.com/resources/articles/async-tools), [changelog](https://claude.com/changelog/async-tools-keep-claude-working).
- **Added:** Supabase Launch Week 16 Day 3: Trusted Partner Program (2026-12-09): partner integrations get their own Postgres role + short-lived token instead of your DB password; Postgres 17+. Official: [Supabase blog](https://supabase.com/blog/secure-database-access-for-trusted-partners).
- **Added:** Canva Cora (2026-12-08): single AI agent that builds/edits whole projects (incl. websites) in the Canva editor, replacing Canva AI 2.0; Free, Pro and Business worldwide. Official: [Canva newsroom](https://www.canva.com/newsroom/news/cora-ai-creative-partner/) (missed in the Dec 9 scan).

### Ranking slots
- No ranking changes. App Builders still has 6 tools (open 7th slot after Anything); no verified, clearly deserving replacement found this run (Canva Cora is a design agent inside Canva, not a vibe-coding app builder). Video still full (6 tools, as in prior runs); FLUX 3.1 Video comes from Black Forest Labs (already listed under Image as "Black Forest Labs FLUX"), so it doesn't need a separate video slot. Midjourney V9 and Ideogram 4.6 Dev are new models from listed Image tools (#1 Midjourney, Ideogram).

### Listing fixes
- None needed. Re-verified: Midjourney plans unchanged with V9 (Basic $10, Standard $30, Pro $60, Mega $120/mo; 20% off annual) on docs.midjourney.com; listing ("paid only, from $10/mo") still accurate. Black Forest Labs is still pay as you go with no subscription (bfl.ai/pricing). Anything closure page still live (200).

### Scanned but not added
- Supabase LW16 Day 4 (Dec 10) still sealed when checked ~7:10 AM Arizona (Day 4 is also Builder Day in 14 cities) — check tomorrow along with Day 5 (Dec 11). Qwen-SVG (Dec 10, research system/paper + GitHub, not a product release). Claude Explore page beta (Dec 9, Team/Enterprise artifact sharing), Claude Tag GA in Slack (Dec 8), Claude Enterprise Purview labels, Microsoft 365 connector write tools default-on (business/admin). Google Gemini agent for business going global + "minis" (Workspace/enterprise). GitHub Copilot app Word/Excel/PowerPoint files (Dec 10), Copilot code review severity filters (Dec 9) (minor). Vercel changelog: Board MCP events, AI Gateway credits in Factory, Vercel CI deployment checks (Dec 9, minor). Grok Build Fall 2026 Developer Habits Report, Vercel 2026 State of Production AI (reports). OpenAI ChatGPT energy/water report, violence-risk interventions, Mazda research (not builder tooling). Anthropic pretraining-misalignment research. Replit post-quantum TLS for published apps (security note). Mistral Clipstral promo (Nov 30, already skipped). Claude Code 2.1.341, OpenCode 2.5.x, OpenAI Agents SDK 0.27.0, langchain-core 1.9.3 (incremental). Hercules $41M raise (funding). SkyAudio-V1, Magenta RealTime 3, SPECTER34, Familiar-1, Nanbeige4.3-3B (niche models). FLUX 3.1 launch discount note: the BFL pricing page now says the FLUX 3.1 Image discount runs until Dec 17 and the Video discount until Dec 23.

### Shutdown / rename watch
- No new shutdowns, renames or listed-plan price changes. Upcoming: Anything editor off **Dec 11** / hosting off Jan 4 (already removed from rankings; closure entry in feed); GPT-5/o3 retire **Dec 11** (no listing references them); Muse Ember 1.1 free week ends Dec 15; Claude Projects default-on for Team orgs Dec 17; FLUX 3.1 Image discount ends Dec 17, FLUX 3.1 Video discount ends Dec 23; Fish Audio Transcribe 1 retires Dec 31; Google AI Ultra coding-agent pilot ends Jan 9, 2027; Devin Red Teaming free assessment offer ends Jan 2027.

## 2026-12-11 (daily release scan, covering Dec 9–11)

### Releases feed
- **Added:** Lovable agent browser (2026-12-11): Lovable can use websites and your accounts for you (cloud browser or your own Chrome-based browser via the extension); asks before consequential steps like paying/sending, never reads passwords, hands over for sign-in codes; counts as chat usage, no separate browser charge. Official: [Lovable changelog](https://docs.lovable.dev/changelog).
- **Added:** Gemini 4 prompt caching/pricing change, announced 2026-12-11, effective **Jan 12, 2027**: cache writes cost 1.25x base input rate; default minimum 5-minute TTL for the 95% cached-read discount; opt-out available. Official: [Gemini API caching docs](https://ai.google.dev/gemini-api/docs/caching), [Gemini API release notes](https://ai.google.dev/gemini-api/docs/changelog) (Dec 11).
- **Added:** Claude Duet out of research preview (2026-12-10): no waitlist; iOS/Android/Mac/web for Pro, Max, Ultra, Team in 150+ countries (not EEA/UK/Switzerland); asks ~1/3 less often, watch/take over its browser; Team plans default-on Dec 17. Official: [Claude changelog](https://claude.com/changelog/claude-duet-out-of-research-preview), [Claude article](https://claude.com/resources/articles/claude-duet-waitlist-lifted), [@claudeai](https://x.com/claudeai/status/2131090969177334183).
- **Added:** Gemini Transcribe 1 + Gemini Transcribe Live 1 (2026-12-10): batch up to 8 h, word timestamps, 8-speaker diarization (<15 min), 1,000 custom terms, 93 languages, $1.25/$7.50 per 1M tokens (~$0.0032/min, 37% below 3.5 Transcribe); Live: real-time voice agents, 8 kHz telephony, 88 languages, $2.50/$15.00 per 1M tokens; free tier for both. Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/), [Gemini API release notes](https://ai.google.dev/gemini-api/docs/changelog) and [pricing](https://ai.google.dev/gemini-api/docs/pricing).
- **Added:** Supabase Launch Week 16 Day 4 (2026-12-10): Supabase CLI v3 with agentic debugging (`supabase logs`, read-only `db query`, local-by-default target, confirmations for remote changes, `--yes` for agents/CI, pg-delta default; breaking changes) + Connected Logs (request/user/session/trace IDs across services, Timeline/User views, usable from CLI/MCP). Official: [CLI v3 blog](https://supabase.com/blog/supabase-cli-v3-agentic-debugging), [Connected Logs blog](https://supabase.com/blog/connected-logs-find-the-root-cause-faster).

### Ranking slots
- No ranking changes. App Builders still has 6 tools (open 7th slot after Anything); no verified, clearly deserving replacement found. Video still has 6 tools (Google Veo, Runway, Kling, Luma, Pika, Hailuo); no new standalone video product this window (MAGI-2 on Pika is distribution of a model already in the feed Nov 2026). Gemini Transcribe models sit inside the listed Google Gemini API, so no new Voice slot.

### Listing fixes
- **Fixed:** Devin Desktop (formerly Windsurf) pricing note: Teams is now a flat $80/month for up to 100 members with **no per-seat price** (was "Teams $80/mo + $40/seat"). Official: [devin.ai/pricing](https://devin.ai/pricing) FAQ ("Teams is a flat $80/month for up to 100 members, with no per-seat price").
- Re-verified unchanged: GitHub Copilot (Free; Pro $10, Pro+ $39, Max $100/mo) on github.com/features/copilot/plans; Lovable (Pro from $25/mo; Free 5 daily credits capped at 30/month) on docs.lovable.dev; Bolt.new (Free 1M tokens/mo, 300K daily; Pro $25/mo) on bolt.new/pricing; v0 (Plus $30/user/mo) on v0.app/pricing; Grok Build (Free, Plus $8, Premium $30, Super $100, Ultra $200) on grok.com/pricing; Claude Code plans (Pro $17 annual / $20 monthly, Max $100, Ultra $200) on claude.com/pricing. replit.com/pricing returned an empty page to curl (not re-verified this run).

### Scanned but not added
- Supabase LW16 Day 5 (Dec 11) still sealed when checked ~7:10 AM Arizona — check tomorrow. Gemini Omni 1.1 Flash deprecated Dec 10 (requests route to Omni 1.2 Flash; no listing references it). Claude changelog page launch (Dec 10), Claude Enterprise project-tags Admin API (Dec 10, enterprise), Anthropic Risk Report updates and global AI survey (research/policy). Claude Code native Bun AOT binary (Dec 8, from v2.1.339; perf, announced by Bun's Jarred Sumner) and Claude Code 2.1.345, Codex 0.176.0, Hermes Agent 1.0.1, Zed v1.32 (incremental). GitHub Copilot programmatic tool calling public preview expansion and issue artifacts GA (Dec 11, minor). Lovable scheduled app emails (Dec 10, minor). Pika adds MAGI-2 (Dec 10; MAGI-2 already in feed). OpenAI: GPT-6.2 Astra cryo-EM research, ChatGPT "dot" promo, Dots outbound-calls test (Bloomberg report, not launched), China subsidiary (news). Replit Missions Google Ads demo (Missions already in feed). Qwen4-35B-A3B MTP update (Dec 7, weights unchanged), DeepSeek-V4.1-Flash spot on Together (distribution), Kakao Kanana-2-o, Grafana Gavel-1/O11y-1, Zyphra ZAYA1.5-8B-Diffusion, Tether QVAC TranscribePsy2 (niche models). Spellguard commit provenance (PR wire). Google ADK for Kotlin 2.0 (minor). GPT-6.3 Astra Codex leaks (rumor). X reads were rate-limited (429) at the start of the scan, then worked.

### Shutdown / rename watch
- No new shutdowns or renames. Anything editor goes off **today (Dec 11)** / hosting off Jan 4 (already removed from rankings; closure entry in feed); GPT-5/o3 retire today (no listing references them). Upcoming: Muse Ember 1.1 free week ends Dec 15; Claude Projects and Claude Duet default-on for Team orgs Dec 17; FLUX 3.1 Image discount ends Dec 17, Video discount Dec 23; Fish Audio Transcribe 1 retires Dec 31; Google AI Ultra coding-agent pilot ends Jan 9, 2027; Gemini 4 cache-write pricing starts Jan 12, 2027; Devin Red Teaming free assessment offer ends Jan 2027.

## 2026-12-14 (daily release scan, covering Dec 11–14)

### Releases feed
- **Added:** DeepSeek V4.1-Flash-1214 (2026-12-14): live on web/app/API with unchanged API calls; open weights; stronger agentic capabilities, parallel tool calls, long-horizon computer use, better vibe coding. Official: [Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214), [@deepseek_ai](https://x.com/deepseek_ai/status/2132452693746864478), deepseek.com banner.
- **Added:** GPT-6.3 Astra (2026-12-11) — **big frontier launch**: new OpenAI flagship, native audio/video understanding, persistent mode in Codex + Responses API, 3x usage vs 6.2 on Plus/Pro/Business, API `gpt-6.3-astra` at unchanged $8 / $0.40 cached / $40 per 1M, 25% faster serving. Missed by the Dec 11 morning scan (launched later that day). Official: [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/).
- **Added:** Custom GPTs retired across ChatGPT plans (2026-12-11, 10 AM PT; FedRAMP/deferred Enterprise until Feb 28, 2027; creators pointed to plugins). Official: [OpenAI Help Center](https://help.openai.com/en/articles/8554397-creating-a-gpt).
- **Added:** Supabase Launch Week 16 Day 5 (2026-12-11): six official SDK releases (Flutter v3 beta; Swift v3, Python v3, Kotlin v4, Go v0.1 alpha; Terraform provider beta) + Realtime Replay GA. Official: [Supabase blog: SDKs](https://supabase.com/blog/official-supabase-sdks), [Realtime Replay GA](https://supabase.com/blog/realtime-replay-generally-available).

### Ranking slots
- No ranking changes. Video still full (6); no new video tool this window. App Builders still has 6 tools (open 7th slot); nothing clearly deserving found. GPT-6.3 Astra is a model inside the listed OpenAI API / OpenAI Codex / ChatGPT tools, so no new slot.

### Listing fixes
- None needed. OpenAI API, Codex, GPT Image and Supabase listings are generic and still accurate (Supabase Free plan / Pro from $25 still on supabase.com/pricing).

### Scanned but not added
- Perplexity Agent API browser tool (official changelog says only "December 2026"; the Dec 10 date is from third parties and the blog fetch got a 403, so the exact day couldn't be confirmed). GPT-6.3 Astra in GitHub Copilot (Dec 11), Grok Build, Perplexity apps/Agent API (Dec 12) (distribution). MAI Code 2.1 (Dec 10, benchmarks only, no API yet). Claude: Dispatch in Cowork retired Dec 11 (minor feature), VS Code terminal questions (Dec 13), status-page uptime change (minor). ChatGPT Advanced/Standard Voice merged into GPT-Live (Dec 11, consumer). Hermes Agent 1.0.2/1.0.3 (patch releases), Nous advanced-delegation plugin, Codex CLI 0.177.3, Copilot CLI 1.0.126 prereleases, Gemini CLI nightlies, Qwen Code v0.30.0 (incremental). Base44 self-managed GitLab sync (Enterprise only), Dify 1.21.0, Exa 3.1, CrewAI 1.15.52, Pydantic AI 2.81.0 (minor). Grok 1.6T EU training summary (unannounced; Grok 4.7 still newest on xAI's model page). Aleph Alpha Bienenelfe-Mini, Minico M2, Qwen-SVG, Molmo 3 (niche/research). GitHub Copilot Day livestream is Tue Dec 15; check tomorrow.

### Shutdown / rename watch
- Custom GPTs retired Dec 11 (added). GPT-5 / GPT-5 mini / nano sunset Dec 11 (no listing references them). Upcoming: Muse Ember 1.1 free week ends Dec 15; Claude Projects and Claude Duet default-on for Team orgs Dec 17; FLUX 3.1 Image discount ends Dec 17, Video discount Dec 23; Rocket.new closes Dec 31 (not listed); Fish Audio Transcribe 1 retires Dec 31; Anything hosting off Jan 4; Google AI Ultra coding-agent pilot ends Jan 9, 2027; Gemini 4 cache-write pricing starts Jan 12, 2027; Claude Opus/Sonnet 4.5 sunset on Perplexity APIs Jan 22, 2027.

## 2026-12-15 (daily release scan, covering Dec 14–15)

### Releases feed
- **Added:** PixVerse V7 (2026-12-15): up to 60 s in one generation, native audio, up to 2K, 0.1 s shot timing, multi-style; was the anonymous "Kung Fu Santa" #1 on Artificial Analysis text-to-video. Official: [@PixVerse](https://x.com/PixVerse/status/2132648926906097676), pixverse.ai/en/blog.
- **Added:** OpenAI Skydive (2026-12-14) — **big launch**: real-time computer use in the ChatGPT Mac app by voice or text, 10x+ faster than existing ChatGPT computer use; Pro (outside EEA/UK/CH) and Business Premium; Windows coming. Official: [OpenAI](https://openai.com/index/meet-skydive/), [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes).
- **Added:** ChatGPT Chat + Work merged; **ChatGPT and Codex now share one usage allowance** on Plus/Pro/Business (Instant text chats unlimited) (2026-12-14). Official: [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes).
- **Added:** Kling 4.5 Preview (2026-12-14): 45 s single-pass clips, multilingual dialogue/lip sync, MCP + CLI, API for select enterprise/devs; up to 50% off launch week. Official: [@Kling_ai](https://x.com/Kling_ai/status/2132491106470564172).
- **Added:** Claude Design built into Claude; standalone claude.ai/design closed Dec 14. Official: [Claude changelog](https://claude.com/changelog).
- **Added:** Google's new Gemini agent (2026-12-14): free, proactive, Agent tab in US/CA/AU/KR; agentic Gemini Live globally (70+ languages). Official: [Google blog](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/).
- **Added:** MiniMax M4 Highspeed (2026-12-14): 200+ TPS, $1.60/$6.20 per 1M tokens. Official: [@MiniMax_AI](https://x.com/MiniMax_AI/status/2132492682094133596).

### Ranking slots
- **Added PixVerse to Video Generation (#7)**, filling the open video slot: freemium — free Basic plan; Standard $10/mo ($8/mo yearly), Pro $30, Premium $60 (Ultra $249). Verified on [app.pixverse.ai/subscribe](https://app.pixverse.ai/subscribe).

### Listing fixes
- **Updated:** Kling AI description from Kling 4.0 (30 s) to Kling 4.5 Preview (45 s, dialogue/lip sync).
- **Updated:** OpenAI Codex pricing note — Codex now shares one usage allowance with ChatGPT (source: ChatGPT release notes Dec 14).

### Scanned but not added
- Grok Bot app building + hosting (Dec 14): only third-party coverage and @grok replies found, no official announcement page — recheck. Claude Home Screen widgets beta (Dec 14, consumer). Fish Audio Realtime1-Mini open weights (Dec 14, niche voice). Devin Outcomes/Budgets and ChatGPT Business quota in Devin (Dec 14, enterprise). Claude Code background auto-compact (minor). Runway Agent Swap (minor). OpenAI RSI policy, Perplexity funding (news). Replit Gov LOI (news).

### Shutdown / rename watch
- claude.ai/design standalone site closed Dec 14 (feature moved into Claude; no listing references it). Upcoming: Muse Ember 1.1 free week ends today Dec 15; Claude Projects/Duet default-on for Team orgs Dec 17; FLUX 3.1 Image discount ends Dec 17, Video Dec 23; Kling 4.5 launch-week discount ends ~Dec 21; Fish Audio Transcribe 1 retires Dec 31; Gemini 4 cache-write pricing Jan 12, 2027.

## 2026-12-16 (daily release scan, covering Dec 15–16)

### Releases feed
- **Added:** GitHub Copilot Day roundup (2026-12-15): Copilot cloud sandboxes get file browser, terminal, port forwarding and Tailscale (GA); computer use in cloud sessions (desktop + browser, screenshots/videos); Agent Merge in the cloud fixes review comments and code scanning alerts, org-wide auto-enable; automations copy/share by link; GitHub Noodles technical preview (invite-only). Official: [GitHub changelog: cloud](https://github.blog/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/), [computer use](https://github.blog/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/), [Agent Merge](https://github.blog/changelog/2026-12-15-agent-merge-in-the-cloud-adds-review-fixes-and-easier-rollout-at-scale/), [Automations](https://github.blog/changelog/2026-12-15-copilot-automations-easier-sharing-and-new-tools/), [Noodles](https://github.blog/changelog/2026-12-15-github-noodles-in-technical-preview/).
- **Added:** Copilot code review Adaptive/Max effort + Secret Protection AI Scan GA; automatic Adaptive-effort reviews 30% off Dec 15–31, 2026 (ends 23:59 PT Dec 31). Official: [GitHub changelog](https://github.blog/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/).
- **Added:** Claude Code voice conversations on web/desktop (beta, Pro/Max/Ultra/Team) + SSH sessions in Claude Desktop GA + MCP events beta (2026-12-15). Official: [Claude changelog](https://claude.com/changelog/voice-conversations-in-claude-code).
- **Added:** Google AI Studio: publish up to 10 apps free on Cloud Run (eligible Starter Tier accounts, up from 2), Firestore database viewer, published-app analytics (2026-12-15). Official: [Google Developers Blog](https://developers.googleblog.com/en/publish-more-apps-google-ai-studio/).
- **Added:** Sakana Code (open-source coding agent, Apache 2.0 core + CLI; macOS desktop app, macOS/Linux CLI) + Fugu Max v2 orchestration model ($1.00 / $4.50 / $0.10 cached per 1M) (2026-12-15). Official: [Sakana AI](https://sakana.ai/sakana-code-release/), [sakana.ai/code](https://sakana.ai/code/).
- **Added:** Lyria 4 music model (2026-12-15): GA on Gemini API paid tier at $0.10/request (edit turns included), 48 kHz stereo full songs, instrumental references, section/stem/lyric editing; rolling out in Flow Music, AI Studio, Gemini app (eligible AI Ultra). Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/), [Gemini API release notes](https://ai.google.dev/gemini-api/docs/changelog), [@GoogleDeepMind](https://x.com/GoogleDeepMind/status/2132898781733761348).
- **Added:** Eleven Dubbing v2.5 (2026-12-15): 90+ languages, sings, full-mix in/out, -60% WER and -51% accent leakage vs v2 (ElevenLabs internal evals); ElevenCreative, ElevenAPI, ElevenMusic. Official: [ElevenLabs blog](https://elevenlabs.io/blog/eleven-dubbing-v2-5).
- **Added (recheck resolved):** Grok Bot app building + hosting (2026-12-14, Grok Bot 1.11.3): Bots build and publish web apps via Grok Build Cloud Agents (hosting, database, sign-in), Publish/App secrets cards, Apps in Library. Official: [Grok Bot changelog](https://grok.com/product/bot/changelog), [docs.grok.com/grok-bot/apps](https://docs.grok.com/grok-bot/apps).
- **Added (recheck resolved):** Perplexity Agent API browser tool, dated **2026-12-10** from the official blog post ("Dec 10, 2026", seen in the search index's copy; direct fetch got a 403 again, WebFetch timed out). Docs changelog says "December 2026". Official: [Perplexity blog](https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api), [docs](https://docs.perplexity.ai/docs/agent-api/tools/browser).

### Ranking slots
- No ranking changes. App Builders still has 6 tools (open 7th slot). Grok Bot apps is a feature of Grok Bot/Grok Build (Grok Build already #1 in Coding), not a standalone app builder; Sakana Code is too new and tied to one model for a Coding slot. Lyria 4 sits inside the listed Gemini API; Dubbing v2.5 inside listed ElevenLabs.

### Listing fixes
- **Updated:** Google AI Studio pricing note: was "paid Gemini API/Cloud usage for higher limits and deployment"; now notes eligible accounts can publish up to 10 apps to Cloud Run at no cost (source: Google Developers Blog, Dec 15).
- Re-verified unchanged (prices found on pricing pages via curl): GitHub Copilot ($10 / $39 / $100), Bolt.new ($25), v0 ($30), ElevenLabs (Starter $6). midjourney.com/plans returned 403 to curl (not re-verified).

### Scanned but not added
- Gemini Decision 2 + NVIDIA Nemotron 3.5 Decision (Dec 15, decision/classifier models; niche). Kimi K3.1 Pro in GitHub Copilot (Dec 15, distribution). Codex CLI 0.178.0 (GPT-6.3 Astra default, /goal, spending alerts; incremental), Claude Code 2.1.348, Grok Build CLI 1.0.114 (incremental). ChatGPT dot email on Plus + new Read Aloud voices (Dec 15, consumer; Legacy voices retire Jan 5, 2027). OpenAI plugin analytics (25K+ plugins; minor), GPT-6 Cyber "dynamic weird machine programming" and Enterprise Signals report (research/report). Claude: Explore page + profiles/usernames on Max (beta), Salesforce in Claude GA (Team/Enterprise), Design/Slides GA on 3P, /buddy (minor/enterprise). Lovable App levels (Enterprise) + media cost approval (minor). Runway Mirelo SFX 2.1 (third-party SFX model on Runway; minor). VS Code 1.151 (covered by Copilot roundup). Vercel: Workflow SDK concurrency, scheduled Security Review deep scans, Python 3.15, DeepSeek V4.1 Flash 1214 in Token Pass (minor/distribution). GitHub weekly scheduled AI scans (Dec 16, public preview, Team/Enterprise). Supabase plugin in Antigravity Marketplace (Dec 16, minor). Context7 source-code search tools (minor). Naver Bird agent, Meta Muse agent in India (consumer, regional). Cloudflare Everywhere (Dec 14, enterprise on-prem). Praex coding agent (EarlyHound only, no track record). GLM-5.3, Tencent Hy4 preview, Qwen3.8-Flash-Next: reported as new by some outlets, but official pages date them August 2026 (stale). X reads were rate-limited (429) for the first part of the scan, then worked.

### Shutdown / rename watch
- Gemini 4 Argon deprecated Dec 15 (API requests auto-route to Gemini 4 Carbon at Carbon rates; no listing references it). Lyria RealTime / Live Music API shut down Dec 15 (not listed). GitHub Copilot retired Claude Fable 5, Haiku 4.5, Gemini 3.8 Flash, Gemini 4 Argon, Grok 4.6 on Dec 14; Kimi K3 follows Dec 18 (Copilot listing is generic). Claude Science standalone app access ends Dec 16 for Pro/Max/Ultra/Team (Jan 8 Enterprise; moving into Claude; not listed). Muse Ember 1.1 free week ended Dec 15, now $0.07/$0.35 per MTok (a model, not listed). Upcoming: Claude Projects/Duet default-on for Team orgs Dec 17 (recheck tomorrow); FLUX 3.1 Image discount ends Dec 17, Video Dec 23; Kling 4.5 launch-week discount ends ~Dec 21; Copilot Adaptive code review 30% off ends Dec 31; Fish Audio Transcribe 1 retires Dec 31; ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027.

## 2026-12-17 (daily release scan, covering Dec 16–17)

### Releases feed
- **Added:** Cohere North Code (2026-12-17): enterprise AI coding platform (coding agents, optional PR security review on Cohere's cyber-capable model, any-provider model choice, central governance and budgets); dedicated Cohere infrastructure now, on-prem 2027. Official: [Cohere blog](https://cohere.com/blog/introducing-north-code).
- **Added:** Replit acquires Cline (2026-12-16) — **notable for our rankings**: Cline stays open source (Apache 2.0) and works with your own provider, but Cline sign-ups/credit purchases stopped Dec 16, Cloud tasks deprecated, credits and ClinePass end Jan 15, 2027, account data deleted by Feb 12, 2027. Official: [Replit](https://replit.com/news/replit-acquires-cline), [Cline docs](https://docs.cline.bot/joining-replit).
- **Added:** Meta Muse Video 2 + Muse Image 2 (2026-12-16): 4–30 s clips with synced sound at 720p, six aspect ratios, reference/extend/edit; Meta Model API $0.08/s video, $0.01/image; Muse app, Muse Code, Runway and other partners. Official: [Meta AI Research](https://research.meta.ai/blog/muse-video2-and-image2), [Meta newsroom](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/), [dev.meta.ai](https://dev.meta.ai/resources/blog/build-with-muse-image-2-and-muse-video-2) (dev blog is dated Dec 15; research blog, newsroom and @AIatMeta post are Dec 16, used Dec 16).
- **Added:** Gemini Live 1 + Gemini Live Duplex 1 (2026-12-16): full-duplex see/listen/talk model (#1 AA Speech-to-Speech) and upgraded production voice-agent model (70+ languages, 2,000+ voices, Tau-Bench 3.0 Voice 88.0%); AI Studio + Live Interactions API. Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/), [@GoogleAIStudio](https://x.com/GoogleAIStudio/status/2133291717407494608).
- **Added:** Grok Build enterprise update (2026-12-16): Windows cloud agents (beta), declarative environments + incremental builds (up to 7x faster), HTTP secrets, Project API, agentic settings, custom RBAC; all paid plans. Official: [grok.com/news](https://grok.com/news/grok-build-enterprise-updates).
- **Added:** Replit Code Review (2026-12-16): Cloud Agents review GitHub PRs (incl. non-Replit), fix via PR Watch; 94% precision / 65% high-severity recall on ReviewBench (Replit's figures); Replit Enterprise. Official: [Replit blog](https://replit.com/blog/cloud-agents-code-review).
- **Added:** GitHub Copilot GA in Xcode 27.3's built-in assistant, all Copilot plans (2026-12-16). Official: [GitHub changelog](https://github.blog/changelog/2026-12-16-github-copilot-in-xcode-now-in-stable-ga/).
- **Added:** Perplexity Hydra 1 Flash (2026-12-16): open-weight multi-agent-RL research model + open-source harness/CLI; Agent/Orchestrator API, 1M context, $0.15/$0.50 per 1M ($0.03 cached). Official: [Perplexity blog](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research), [API changelog](https://docs.perplexity.ai/docs/resources/changelog).

### Ranking slots
- No ranking additions. Muse Video 2 is a strong Video candidate (one third-party board ranks it #1 overall) but it launched yesterday; Video already has 7 tools (PixVerse filled the Sora slot Dec 15). Watch for a week before swapping anything. App Builders still has an open 7th slot; nothing new qualified.

### Listing fixes
- **Updated:** Cline (Coding #7). Description now notes the Cline team joined Replit; pricing note now says free/open source with your own provider or local models, Cline accounts closed to new sign-ups Dec 16, Cline credits/ClinePass end Jan 15, 2027; verifiedSource → [docs.cline.bot/joining-replit](https://docs.cline.bot/joining-replit). Kept at #7 since the open-source agent still works with your own key. Re-check its rank once Replit's plans for it are clear.
- **Updated:** the free-coding-agent guide quote in `src/lib/guides.js` to match the new Cline pricing note (the build checks that guide quotes appear in tools.json).
- Quick curl spot-check of pricing pages (grok.com, claude.com, bolt.new, v0.app, Copilot plans, replit.com) returned 200 with expected price points; no changes found.

### Scanned but not added
- Gemini Titanium (Dec 16, frontier cyber model, approved Fairwind Beacon partners only, $6/$30 per MTok; not usable by most builders). Codex desktop "Approve for me" default approval (Dec 16, minor). Claude for Outlook GA, Claude Rust SDK beta, OpenTelemetry GA, sign in to plugins with Claude, MCP tunnels GA on Enterprise (Dec 16, minor/enterprise). Supabase sign-in with Claude (Dec 16, minor). Vercel Agent Plugins 1.1 hooks (minor). GitHub PR artifacts public preview (Dec 16, minor). Runway ACE Music V1 (Dec 16, music in Runway). Ideogram 3D (third-party 3D models), Ideogram 4.6 Realtime LoRA (minor). Bolt notification inbox, Base44 WhatsApp PDFs (minor). Zed v1.33, Netlify Agent Runners adds Grok Build (incremental/distribution). MiniMax M4 on US infrastructure (distribution). LangChain raven-1 trace-grader, Perplexity Guardian 1 Decider, NVIDIA Nemotron 3.5 Decision, Gemini Decision 2 (niche decision/eval models). Tencent Hy Image 3.5 (Dec 17, regional image model, only seen in press). Grok Bot ticket buying / calls in Canada and UK (consumer). Cognition acquiring Zellic and V12 (security M&A). VeriSilicon ZSPAgent (niche).

### Shutdown / rename watch
- Cline accounts/credits wind down (sign-ups closed Dec 16; credits and ClinePass end Jan 15, 2027; data deleted by Feb 12, 2027). The open-source agent continues. No other shutdowns or renames among listed tools. Upcoming: FLUX 3.1 Image discount ends today Dec 17, Video Dec 23; Kimi K3 leaves Copilot Dec 18; Kling 4.5 launch-week discount ends ~Dec 21; Copilot Adaptive code review 30% off ends Dec 31; Fish Audio Transcribe 1 retires Dec 31; raven-1 free in LangSmith until Dec 31; ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027.

## 2026-12-18 (daily release scan, covering Dec 16–18)

### Releases feed
- **Added:** Mistral 5 Nano & Mistral 5 Flash ("NemoChonks") (2026-12-17) — **big open-weight release**: preview MoE models co-developed with NVIDIA (Nemotron Coalition) under Mistral Ecosystem Open-Weight 5 (modified MIT). Nano (95B/7B active, single Hopper GPU) $0.105/$0.30 per 1M ($0.0125 cached); Flash (422B/24B active, 40.4 AA Intelligence Index) $0.21/$0.60 per 1M ($0.025 cached). On Hugging Face, OpenRouter, Mistral API, Mistral Vibe. Official: [Mistral blog](https://mistral.ai/news/mistral-5/).
- **Added:** Lovable native iOS & Android apps (beta) (2026-12-17) — **notable for our #1 App Builder**: builds Expo/React Native apps from prompts or alongside existing web apps sharing Lovable Cloud, with cloud iPhone/Android previews (10 free credits/wk), QR/TestFlight install, guideline checks, and App Store Connect / Play Console packaging (first mobile app prompt free up to 20 credits through Dec 31). Official: [Lovable blog](https://lovable.dev/blog/native-mobile-apps-in-lovable).
- **Added:** Perplexity for Engineering (2026-12-17): multi-model coding agent in Mac app and Perplexity CLI on rebuilt Code Mode harness; switch frontier models mid-task or pair writer/reviewer models across local, remote SSH, and Perplexity cloud with persistent Teammates. Official: [Perplexity blog](https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering).
- **Added:** Meta Muse Realtime Voice (2026-12-17): speech-to-speech API on Meta Model API (plus LiveKit and Pipecat) with async delegation to text models/agents, 200+ voices, 70+ languages (11 verified), 87 on AA Speech-to-Speech Index at $1.41/hr input audio. Official: [Meta AI Research](https://research.meta.ai/blog/muse-realtime-voice).
- **Added:** Thinking Machines Lab Inkling Interaction (2026-12-17): full-duplex voice, video, and screen-sharing interaction model open in public playground, with Interaction API preview for design partners and developer waitlist; forks parallel streams for agentic tasks while staying conversational. Official: [Thinking Machines Lab](https://thinkingmachines.ai/news/inkling-interaction/).
- **Added:** Raycast Agents (2026-12-17): standalone Mac app for long-running coding and computer tasks using your existing Claude or ChatGPT subscription (free for individuals, no Raycast Pro needed); git worktrees, diff review, terminal, browser/computer use, Raycast MCP, early-access shared projects. Official: [Raycast blog](https://www.raycast.com/blog/introducing-raycast-agents).
- **Added:** ElevenLabs Eleven Lipsync (2026-12-17): video-and-audio-to-video lip sync model matching active speakers' mouths to dubbed/new audio tracks; live in ElevenAPI, ElevenCreative, and hosted MCP alongside Eleven Dubbing v2.5. Official: [ElevenLabs blog](https://elevenlabs.io/blog/eleven-lipsync).
- **Added:** Cloudflare Workers Agent tracing (2026-12-17): full-run session replay, trace waterfalls, `cf sql query` / SQL API, and OpenTelemetry GenAI export for agents built with Pi, Vercel AI SDK, Flue v3, or custom harnesses. Official: [Cloudflare changelog](https://developers.cloudflare.com/changelog/post/2026-12-17-agent-tracing/).
- **Added:** Anthropic Claude quick write + voice mode updates (2026-12-17): desktop voice dictation & drafting/editing across apps in beta (Mac, Windows, Linux; Free/Pro/Max/Ultra), task execution in voice mode (Pro/Max/Ultra/Team), mobile Live Translate beta, 60 dictation / 50 voice languages. Official: [Claude](https://claude.com/resources/articles/talk-instead-of-type).
- **Added:** Vercel Workflow SDK QuickJS unlimited events + AI Gateway Audited ZDR (2026-12-17): opt-in QuickJS snapshotting removes the 25,000-event-per-run cap for long-running agents/chats; Audited ZDR routes only to providers with published independent ZDR audits (Baseten, Modal). Official: [Vercel Workflow SDK changelog](https://vercel.com/changelog/workflow-sdk-now-supports-unlimited-events-per-run), [Audited ZDR changelog](https://vercel.com/changelog/audited-zdr-is-now-live-on-ai-gateway).
- **Added:** Vercel AI SDK HarnessAgent v2 (2026-12-16): native durable execution across crashes/processes, multitenancy, MCP config, tool approval policies, browser support, and adapters for Claude Code, Codex, fx, OpenCode, Pi, and ToolLoopAgent. Official: [Vercel changelog](https://vercel.com/changelog/harnessagent-v2-durable-execution).

### Ranking slots
- No ranking slot additions or swaps today. Video is full (7 tools; still watching Meta Muse Video 2). App Builders still has an open 7th slot; nothing new qualified. Coding Agents (9 tools) has two interesting newcomers from Dec 17 (Perplexity for Engineering, Raycast Agents) to watch for a week before considering any swap. Voice (7 tools) keeps Hume AI at #7 with corrected positioning (see Listing fixes), though it is now a candidate to replace with a dedicated voice-generation/speech-to-speech tool in a future review.

### Listing fixes
- **Updated:** Hume AI (Voice #7). Verified from [hume.ai](https://www.hume.ai) and [dev.hume.ai/home/support/retired-voice-apis](https://dev.hume.ai/home/support/retired-voice-apis) that Hume retired its hosted Octave TTS and EVI speech-to-speech APIs on Nov 13, 2026 and pivoted to its Audio Decision Model and voice-AI evaluation platform (500K free tokens). Updated description, bestFor, and pricingNote so Vibe Ranked no longer misleads builders looking for a TTS/voice-agent API.
- **Updated:** Lovable (App Builders #1). Description now mentions native iOS/Android mobile apps alongside full-stack web apps.

### Scanned but not added
- GitHub Copilot dotfiles sync to cloud sessions (Dec 17, minor). OpenAI Codex CLI v0.179.0 (Dec 17, incremental TUI/sandbox update). Claude Code 2.1.352 / desktop answer-while-working, Claude Sheets/Whiteboards/Motion GA, Claude Conjectures molecular biology grants (Dec 17, incremental/science). Google DeepMind EmbeddingGemma for Biomedicine (Dec 17, biomed niche). Google AI Studio Managed Agents Dashboard (Dec 8, out of window; Dec 17 X post was a reminder). Cloudflare Artifacts SDK / Kumo component & `cf init --from-worker` (Dec 17, minor). Seedance 2.6 on Runway (Dec 18, distribution). Runway Ads playables (Dec 17, marketing niche). YandexGPT 4 Pro/Lite (Dec 18, regional). Elyx text-based UI design tool (Dec 17, design niche). Exa plugin for ChatGPT/Codex (Dec 17, integration). Cohere Parse 5.1 (Dec 16, document parser niche). Elon Musk X roadmap post for Grok 4.8/4.9 (unreleased roadmap).

### Shutdown / rename watch
- **Catch-up verified:** Hume AI retired Octave TTS and EVI speech-to-speech APIs on Nov 13, 2026 (listing fixed today). No new shutdowns or renames among listed tools in this window. Upcoming: Kimi K3 leaves GitHub Copilot today (Dec 18); Kling 4.5 launch-week discount ends ~Dec 21; FLUX 3.1 Video discount ends Dec 23; Lovable 20 free mobile-app credits & Copilot Adaptive code review 30% off & Fish Audio Transcribe 1 retirement & raven-1 free period end Dec 31; ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027; Cline credits/ClinePass end Jan 15, 2027 (data deleted by Feb 12, 2027).

## 2026-12-21 (daily release scan, covering Dec 18–21)

### Releases feed
- **Added:** ByteDance Seedance 2.6 API on BytePlus ModelArk (2026-12-21): international public API access for Dreamina-Seedance-2.6 (also on Volcano Engine Ark and Runway Dev) — 4–30s clips at 720p/1080p/native 4K (MP4/MOV), up to 50 omni-reference assets, optional audio; drops 480p and draft mode, Flash API coming soon. Official: [BytePlus ModelArk docs](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6).
- **Added:** Google Gemini Helium (2026-12-18) — **big model launch**: fast midrange model replacing Hydrogen for high-volume coding and parallel subagents; 40%+ fewer output tokens at Hydrogen's top intelligence (20–30% lower live coding cost, up to 2x faster turns at xhigh, 55 on AA Intelligence Index v5.1, 52.0% on AutomationBench v1.5); $1.50/$7.50 per 1M tokens, 1M context. Live in Gemini API, AI Studio, Antigravity, Gemini app, AI Mode in Search. Official: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/).
- **Added:** OpenAI GPT-Live-1.2 (2026-12-18) — **big voice/multimodal launch**: full-duplex voice model with live video and screen-sharing input; default in ChatGPT Voice Mode for Plus/Pro/Business/Enterprise (Quip for Free/Go), powers voice in Codex, and live in the OpenAI API over WebRTC at $0.05/min audio, $0.07/min with video, $0.02/min standby (40+ voices). Official: [OpenAI](https://openai.com/index/introducing-gpt-live-1-2/), [API docs](https://developers.openai.com/api/docs/models/gpt-live-1.2).
- **Added:** Meta Muse Glimmer 1.5 (2026-12-18) — **big local open-weight launch**: 30B dense multimodal model under Apache 2.0 for Mac/PC single consumer GPU (with open-source `muse-inference`, llama.cpp, ExecuTorch, vLLM, SGLang); 74.1 on DeepSWE v1.1, 34.9 on Terminal-Bench 4.1-AA, 32.1 on OSWorld v2.1. Official: [Meta AI Research](https://research.meta.ai/blog/muse-glimmer-1-5), [dev.meta.ai](https://dev.meta.ai/models/muse-glimmer).
- **Added:** NVIDIA Nemotron-Labs Cascade-3-30B-A3B (2026-12-18): open 30B MoE (3B active) agentic coding model under OpenMDW 1.1 trained across ~1M SWE/terminal/frontend/cybersecurity/3D environments; 85.3 on Terminal Bench 2.1, 75.7 on SWE Verified, 79.2 on SWE Pro V2 (Hard). Official: [NVIDIA Research](https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/), [Hugging Face](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B).
- **Added:** Google Antigravity Remote Agents free tier + CLI Agent View (2026-12-18): cloud-hosted Remote Agents opened to all individual plans including Free, alongside Gemini Helium, `agy agentview` parallel-agent triage, and shared `agy server` sessions. Official: [Antigravity Remote Agents docs](https://antigravity.google/docs/remote-agents/), [Google AI Forum](https://discuss.ai.google.dev/t/antigravity-updates-from-last-week-dec-14-18/216617).
- **Added:** Google Cloud SpannerCG (2026-12-18): open-source Spanner code-graph indexer and MCP tool for Claude Code, Antigravity, and Codex; cuts agent token usage up to 50% and tool calls up to 65% on large repos. Official: [Google Cloud Blog](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner).
- **Added:** Vercel Token Pass $5/mo & $20/mo tiers (2026-12-18): $5/mo for up to $100 in featured open-weight model usage (20% per 5-hr cap) and $20/mo Plus for up to $200 with no 5-hr cap, ZDR via AI Gateway. Official: [Vercel changelog](https://vercel.com/changelog/token-pass-now-starts-at-5-for-up-to-100-in-tokens).
- **Added:** Capy Swarms (2026-12-17, missed in Dec 18 morning scan): `/swarm` and `/goal` multi-agent coordinator running hundreds of isolated cloud VMs with deterministic spend/memory/model limits. Official: [Capy blog](https://capy.ai/blog/introducing-capy-swarms).

### Ranking slots
- No ranking slot additions or swaps today. Video is full (7 tools; Seedance 2.6 API is now live internationally on BytePlus and Runway Dev—worth watching for a future video review). App Builders still has an open 7th slot.

### Listing fixes
- **Updated:** Google Antigravity (Coding Agents #6). Updated `pricingNote` to reflect verified Dec 2026 pricing and free-tier expansion: Free individual plan now includes Gemini Helium and Remote Agents; Google AI Pro is $19.99/mo (verified on [antigravity.google/pricing](https://antigravity.google/pricing) and [antigravity.google/docs/remote-agents.md](https://antigravity.google/docs/remote-agents.md)).

### Scanned but not added
- Vercel BotID reason categories (Dec 21, minor security logging) & Holiday $10 Pro+Token Pass bundle (promo). Muse Glimmer 1.5 & Kling 4.5 Preview on Vercel AI Gateway (Dec 18–19, distribution). Claude Code fullscreen keyboard text selection (Dec 19, minor). Artificial Analysis Intelligence Index v5.1 update (Dec 18, benchmark update). Bloomberg report on OpenAI offering select customers unreleased models (Dec 21, unannounced/press report).

### Shutdown / rename watch
- No new shutdowns or renames among listed tools in this window. Kling AI's `tools.json` listing does not mention the Dec 14 launch-week promo, so no stale discount text to clean up. Upcoming: FLUX 3.1 Video discount ends Dec 23; Lovable 20 free mobile-app credits, Copilot Adaptive code review 30% off, Fish Audio Transcribe 1 retirement, and raven-1 free period end Dec 31; ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027; Cline credits/ClinePass end Jan 15, 2027.

## 2026-12-22 (daily release scan, covering Dec 21–22)

### Releases feed
- **Added:** Moonshot AI Kimi K3.2 Flash (2026-12-22) — **notable model launch**: first Flash model built for speed and cost efficiency, 1M context, native image/video inputs; live in Kimi Work/Code/app today, API ($0.30/$1.20 per 1M in/out, $0.006 cached) and open weights coming in the next few weeks. Official: [Kimi blog](https://www.kimi.ai/blog/kimi-k3-2-flash).
- **Added:** Anthropic Claude Opus 5.6 and Claude Sonnet 5.6 (2026-12-21) — **major flagship model launch**: same pricing as 5.5 (Opus $4/$20, Sonnet $2/$10 per 1M tokens); Opus 5.6 hits 57.6% on FrontierCode 2.0 Main (Sonnet 5.6 52.1%) and 73.0% on Terminal-Bench 4.1 (Sonnet 5.6 67.9%); Sonnet 5.6 is the new Free-plan default on claude.ai; live across Claude apps, Claude Code (v2.1.354 default), Claude Duet, GitHub Copilot, AWS, Google Cloud and Microsoft Foundry, plus Claude 3D Builds and up to 2x holiday usage limits through Jan 3. Official: [Anthropic news](https://www.anthropic.com/news/claude-opus-5-6-and-sonnet-5-6), [changelog](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6).
- **Added:** OpenAI Voyager + GPT-Ada (2026-12-21) — **major early-access frontier program**: select companies/researchers get access to in-development frontier models starting with GPT-Ada for multi-step, multi-agent software engineering (Codex, OpenAI API, GitHub Copilot private preview). Official: [OpenAI](https://openai.com/index/voyager/).
- **Added:** OpenAI GPT-6.2 Cyber (2026-12-21): autonomous cybersecurity model for finding exploits, writing patches and red-teaming fixes without source code; rolling out to Daybreak Red (incl. Amazon Bedrock) alongside expanded Daybreak Blue access. Official: [OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/).
- **Added:** Mistral Voxtral 3.1 (2026-12-21): four audio models in public preview on Mistral API/AI Studio — Mini Transcribe 3.1 ($0.0035/min), Small Transcribe 3.1 ($0.004/min), sub-500ms Realtime 3.1 ($0.008/min) and Mini TTS 3.1 ($13/1M chars, 39 languages, 43 voices, cloning). Official: [Mistral release notes](https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family).
- **Added:** Luma Labs Luma Build (2026-12-21): agentic creative app store inside Luma to describe, remix and share custom canvas tools in plain language. Official: [Luma](https://lumalabs.ai/news/introducing-luma-build).
- **Added:** OpenRouter `:tee` encrypted inference (2026-12-21): hardware-isolated TEE routing via `:tee` slug or `provider.tee: true` with continuous attestation and no OpenRouter surcharge. Official: [OpenRouter blog](https://openrouter.ai/blog/announcements/tee-encrypted-inference/).

### Ranking slots
- No ranking slot additions or swaps today. Video is full (7 tools); App Builders still has an open 7th slot.

### Listing fixes
- **Updated:** Anthropic API (LLM APIs #1). Updated `pricingNote` example from Sonnet 5.5 to Sonnet 5.6 ($2/$10) and Opus 5.6 ($4/$20 per MTok in/out), verified on [Anthropic docs](https://platform.claude.com/docs/en/models/opus-5-6/overview.md).

### Scanned but not added
- Claude Opus 5.6 / Sonnet 5.6 availability on GitHub Copilot, Replit, Perplexity, Netlify, Devin (Dec 21, distribution). Claude Code v2.1.354 default switch (folded into Opus/Sonnet 5.6 entry). Anthropic 14-day AI R&D speed limit pilot, updated Claude Constitution v2, and alignment reports (Dec 21, policy/safety research). OpenAI GPT-6.3 Astra Fast mode +48% throughput on API (Dec 21, performance update). OpenAI ChatGPT Dots on Apple Watch/Mac menu bar (Dec 18, personal consumer assistant). Tencent Hunyuan Hy4.1 Flash beta (Dec 22, China-only/no English official source page verified). Stencil Labs Tern 1.0 MIT Rust terminal (Dec 20, niche terminal). Netlify Edge Functions on Unikraft MicroVMs (reposted on X Dec 21, original blog Sept 29, 2026). Devin holiday $1,000 credits promo (Dec 21, promo).

### Shutdown / rename watch
- No new shutdowns or renames among listed tools in this window. Upcoming: FLUX 3.1 Video discount ends Dec 23; Lovable 20 free mobile-app credits, Copilot Adaptive code review 30% off, Fish Audio Transcribe 1 retirement, and raven-1 free period end Dec 31; ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027; Cline credits/ClinePass end Jan 15, 2027.

## 2026-12-24 (daily release scan, covering Dec 22–24)

### Releases feed
- **Added:** Tencent Hunyuan Hy4.1 Flash open-weight release (2026-12-24) — 220B total / 12B active MoE multimodal model (64B Engram params), 1M context, built-in 0.85B DFly2.1 speculative drafter, Hy4.1 Flash & INT4 weights under Tencent Hy License. Official: [Hugging Face](https://huggingface.co/tencent/Hy4.1-flash).
- **Added:** OpenAI Agents API beta prebuilt engineering agents (2026-12-23) — three customizable prebuilt agents (CI diagnosis, code review, security review) built on the Codex harness and read-only GitHub tooling. Official: [OpenAI Developers](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/ci-diagnosis).
- **Added:** Runway CLI (2026-12-23) — official terminal CLI (`brew install runwayml/tap/runway` / `npm i -g @runwayml/cli`) for the full Runway Dev video/image/audio API, designed for developers and coding agents. Official: [Runway Dev Docs](https://docs.dev.runwayml.com/guides/quickstart).
- **Added:** Ideogram Canvas (2026-12-23) — node-based infinite creative canvas chaining text, image, 3D and video models into reusable batch workflows. Official: [Ideogram Canvas](https://ideogram.ai/tools/canvas/).
- **Added:** OpenBMB / ModelBest MiniCPM-o 5.5 API (2026-12-23) — 35B-A3B MoE native full-duplex omnimodal agent model (listen, watch, speak while thinking and calling tools). Official: [OpenBMB GitHub](https://github.com/OpenBMB/MiniCPM-o).
- **Added:** Zyphra ZONOS3-Small (2026-12-22) — Apache 2.0 61B MoE (3.9B active) unified audio-language model combining controllable TTS, ASR and audio understanding. Official: [Zyphra](https://www.zyphra.com/our-work/zonos3-small).
- **Added:** Ideogram 4.6 Layerize (2026-12-22) — splits flat designs into clean backgrounds, transparent layers and editable text in app and API ($0.04/image + $0.03/layer, capped at $0.94; ~37s per 2K image). Official: [Ideogram](https://ideogram.ai/models/ideogram-4.6-layerize/).

### Ranking slots
- No new ranking tools added (video-gen already has 7 verified tools).

### Listing fixes
- **Updated:** Mistral AI (LLM APIs #7). Updated `pricingNote` to reflect Mistral's Dec 23 Max plan launch ($74.99/mo, 5x Pro usage) alongside Pro ($14.99/mo), Team ($24.99/user/mo), and pay-as-you-go API, verified on [Mistral Pricing](https://mistral.ai/pricing).

### Scanned but not added
- Z.ai GLM-5.4 (already in releases feed from Nov 23 & Dec 1). Prime Intellect INTELLECT-4 (launched Dec 18–19; Dec 23 was alphaXiv tech report publication). OpenAI ChatGPT & Codex improved sound generation (Dec 24, incremental audio update on X without standalone docs page). OpenAI ChatGPT for Financial Services upgrade & safety case policy update (Dec 22, vertical/policy). Claude mobile widgets update (Dec 23, consumer mobile feature). Replit Desktop import from Claude Code/Codex & Claude Artifacts 1-click import (Dec 22–23, minor UX imports). Mistral Discovery open science research team (Dec 22, research org announcement).

### Shutdown / rename watch
- No new shutdowns or renames among listed tools. Upcoming: Lovable 20 free mobile-app credits, Copilot Adaptive code review 30% off, Fish Audio Transcribe 1 retirement, and raven-1 free period end Dec 31; ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027; Cline credits/ClinePass end Jan 15, 2027.

## 2026-12-25 (daily release scan, covering Dec 23–25)

### Releases feed
- **Added:** OpenAI Sound generation in ChatGPT and Codex (2026-12-23) — new dedicated text-to-audio model for sound effects, ambience, instrumental music and scripted speech in stereo for games, videos and animations; live on all paid ChatGPT plans (Go and above). Official: [OpenAI Sound System Card](https://deploymentsafety.openai.com/sound).
- **Added:** Z.ai GLM-5.4 open-weight release (2026-12-23) — open weights for Z.ai's 754B flagship Loop Transformer model for Generalized Coding, with SGLang, vLLM, TokenSpeed and Transformers support. Official: [Hugging Face](https://huggingface.co/zai-org/GLM-5.4).
- **Added:** Ant Group (inclusionAI) Agent-Venus (2026-12-23) — open-weight multimodal MoE agent models (125B-A6B and 35B-A3B) for tool use, terminal coding, file operations, browser use and computer use (89.8% MCP-Atlas, 88.8% Terminal-Bench 2.1). Official: [Hugging Face](https://huggingface.co/inclusionAI/Agent-Venus-125BA6B).

### Ranking slots
- No new ranking tools added (video-gen already has 7 verified tools).

### Listing fixes
- None needed. Checked Black Forest Labs FLUX listing after Dec 23 FLUX 3.1 Video discount end (no stale promo text present) and Cline listing (Replit acquisition and Jan 15, 2027 wind-down already reflected).

### Scanned but not added
- Mistral Vibe harness update (Dec 24, Nano 31→42 / Flash 43→47 on Artificial Analysis Coding Agent Index; X post only, GitHub latest is patch v3.2.9 on Dec 23). Luma Build Motion Studio & Blockout Buddy (Dec 23–24, feature additions inside Luma Build already added Dec 21). Tencent Hunyuan Hy 3D 3.6 on OpenRouter (Dec 25, distribution). GitHub Copilot for JetBrains cron automations / MCP elicitation (Dec 24, IDE plugin update). Devin Desktop v3.18.13, Factory Droid v1.42.0, Antigravity CLI v1.6.4, Claude Code v2.1.358, Codex CLI v0.180.0 (Dec 23–25, incremental CLI/IDE patch releases). Striding AI Lento 1.0 (Dec 24, robotics niche).

### Shutdown / rename watch
- No new shutdowns, renames or pricing changes among listed tools. Upcoming: Lovable 20 free mobile-app credits, Copilot Adaptive code review 30% off, Fish Audio Transcribe 1 retirement, and raven-1 free period end Dec 31; ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027; Cline credits/ClinePass end Jan 15, 2027.

## 2026-12-28 (daily release scan, covering Dec 24–28)

### Releases feed
- **Added:** Ant Group (inclusionAI) Ling-3.3-flash (2026-12-25) — MIT open-weight native multimodal MoE (560B total / 25B active), text/image/video input, 1M context, 41 on AA Intelligence Index v5.1.1 (+11 vs Ling-3.2-flash). Official: [Hugging Face](https://huggingface.co/inclusionAI/Ling-3.3-flash).
- **Added:** Dify 1.21.1 (2026-12-25) — official Dify plugin for Claude Code and Codex (beta, via difyctl) to build/test/publish Dify apps from a coding agent, plus per-agent MCP access controls. Official: [GitHub release](https://github.com/langgenius/dify/releases/tag/1.21.1), [docs](https://docs.dify.ai/en/cli/claude-code-and-codex-plugin).
- **Added:** Ant Group (inclusionAI) Ling-Harness v1.0.0 (2026-12-24) — MIT open-source terminal coding agent for long-horizon jobs. Official: [GitHub](https://github.com/inclusionAI/Ling-Harness).

### Ranking slots
- No new ranking tools added (video-gen already has 7 verified tools).

### Listing fixes
- None needed. Black Forest Labs FLUX listing carries no promo text (FLUX 3.1 Video discount now 25% off until Jan 6, 2027 per third-party digest). Tencent QClaw shutdown (Dec 24) is not a listed tool.

### Scanned but not added
- Grok 4.8 switch to a 1.8T looped model (Dec 24 Musk post; beta not yet released). DeepSeek Harness v0.4.0-rc.1 (Dec 26, pre-release). OpenMOSS ETA-RL-27B and Tencent Hypa (Dec 26–28, robotics niche). Nvidia nano-code2video (Dec 26, niche 3D agent). inclusionAI Uni-Merge-Qwen4-35B-A3B (Dec 27, model merge). Agent Sprite Forge 1.1 (Dec 27, small skill pack). Google DeepMind Gemini cryptanalysis safeguards (Dec 27, policy). Fortinet FortiAgent and Baidu Xiaoda beta (enterprise / closed beta). Qwen Code 0.33.1 (Dec 28, patch).

### Shutdown / rename watch
- No new shutdowns, renames or pricing changes among listed tools. Upcoming: Lovable 20 free mobile-app credits, Copilot Adaptive code review 30% off, Fish Audio Transcribe 1 retirement, and raven-1 free period end Dec 31; ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027; Cline credits/ClinePass end Jan 15, 2027.

## 2026-12-29 (daily release scan, covering Dec 27–29)

### Releases feed
- **Added:** OpenAI Codex Cloud iPhone and iPad app previews (2026-12-28) — live browser previews on ChatGPT Plus, Pro and Business without Xcode setup; building and installing native apps still requires a Mac with Xcode. Official: [OpenAI Help](https://help.openai.com/en/articles/20001545-using-codex-cloud).
- **Added:** Sand.ai MAGI-2 weights (2026-12-28) — 482B-parameter audio-video model (~27B active), 540p/720p, text, first-frame and reference inputs; MAGI Model Community License requires a separate commercial agreement. Official: [GitHub](https://github.com/SandAI-org/MAGI-2), [Hugging Face](https://huggingface.co/sand-ai/MAGI-2).
- **Added:** Ant Group (inclusionAI) LLaDA3.0-Live (2026-12-28) — open-source full-duplex Chinese/English speech-to-speech model with interruption handling and delegation to external agents. Official: [Hugging Face](https://huggingface.co/inclusionAI/LLaDA3.0-Live).
- **Added:** FastAPI 0.169.0 (2026-12-27) — built-in FastMCP-powered MCP servers via `app.mcp()`. Official: [GitHub release](https://github.com/fastapi/fastapi/releases/tag/0.169.0), [docs](https://fastapi.tiangolo.com/tutorial/mcp/).

### Ranking slots
- No new ranking tools added (today's releases are features of, or downloadable models alongside, already well-covered categories).

### Listing fixes
- **Updated:** Ideogram (Image Generation #4). Official docs and pricing page now show no general free plan: most new accounts start with zero free credits, pay as you go starts at $10, and Plus annual billing is $16/mo (was listed as $15/mo). Changed freemium to paid and noted that some existing accounts and creator badge holders still receive weekly free credits. Official: [Ideogram docs](https://docs.ideogram.ai/plans-and-billing/available-plans), [pricing](https://ideogram.ai/pricing).

### Scanned but not added
- Kimi K3.2 Flash on the official Kimi API (Dec 28; model already added for Dec 22). Cloudflare Workers gRPC (Dec 28 X post; changelog dated Dec 23, out of window). StepFun Step Code Desktop (reported Dec 28; official release notes show v1.0.0 on Dec 1 and only fixes/performance changes in v1.1.3 on Dec 28). Alibaba HappyShrimp 2.0 and DeepSeek Search API image search (Dec 25, out of window). Google AI Studio deploys from any coding agent (early access, not generally released). Hermes Agent v1.1.2 (Dec 27, labeled a patch release), OpenClaw v2026.12.23, OpenCode v2.7.0, Grok Build 2.0.30, Codex CLI alpha and Vercel AI SDK patches (incremental). Base44 Dec 27–28 updates and Convex dashboard update (minor). Ant Digital DT-OCR-1.0, Meta Stem Fission, Context.dev Tablextract (niche). Context.dev Blood Browser (early release). Reflection Beam quantized checkpoints (optimization). Codex/Antigravity quota resets and OpenCode Go limit increase (temporary). Grok 4.8 rumors (no official launch found).

### Shutdown / rename watch
- No new shutdowns or renames among listed tools. Ideogram pricing corrected as noted above. PromptLayer's reported closure does not affect a listed tool; Mistral's disclosed Vibe sandbox intrusion is a security incident, not a shutdown or pricing change. Upcoming: Lovable 20 free mobile-app credits, Copilot Adaptive code review 30% off, Fish Audio Transcribe 1 retirement, and raven-1 free period end Dec 31; ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027; Cline credits/ClinePass end Jan 15, 2027.

## 2026-12-30 (daily release scan, covering Dec 28–30)

### Releases feed
- **Added:** Alibaba Qwen-Image-3.5 (2026-12-30) — image generation and editing on Model Studio, up to 10 reference images, stable across 100+ editing rounds, native transparent RGBA output; international API output $0.012 (1K) / $0.024 (2K) per image. Official: [Alibaba Cloud Model Studio](https://www.alibabacloud.com/help/en/model-studio/qwen-image-3-5).
- **Added:** OpenBMB / ModelBest MiniCPM-o 5.5 weights (2026-12-29) — Apache-2.0 weights and deployment guides for the 35B-A3B full-duplex omnimodal agent model; a new open-weights release distinct from the Dec 23 API launch. Official: [GitHub](https://github.com/OpenBMB/MiniCPM-o), [Hugging Face](https://huggingface.co/openbmb/MiniCPM-o-5_5).
- **Added:** Sand.ai MAGI-2.5 (2026-12-28) — video generation and editing, exclusive to Higgsfield; 4–30 second 1080p clips with optional audio and up to 70 references. Official: [Higgsfield](https://higgsfield.ai/blog/magi-2-5-on-higgsfield).

### Ranking slots
- No new ranking tools added. Video Generation already has 7 verified tools; PixVerse filled the slot Sora left on Dec 15. Today's releases are models or hosted features in already covered categories.

### Listing fixes
- None needed. Official pages still match the checked listings for Lovable, Grok Build, GitHub Copilot, Runway, ElevenLabs, Supabase, Mistral AI (Max $74.99/mo) and Cline. The four Dec 31 changes have not yet taken effect, and none of the ranked listings quotes those specific promotions or models.

### Scanned but not added
- Previously added: Codex Cloud iPhone and iPad previews, MAGI-2 weights, LLaDA3.0-Live (Dec 28). Alibaba Qwen-Audio-4 (reported Dec 30; no official announcement page confirming the full family release and date was found; an Alibaba Cloud doc mentions only a preview model). Higgsfield adds Meta Muse Video 2 (Dec 28, distribution of an existing model). ByteDance SeedWorld (invite-only). Speridlabs Mundus Dev (small third-party 3D world model with a restrictive custom license). Kimi Life Science Plugin (early release, scientific niche). Bleed browser design tool, Telegram TinyASR, Marlin-4B (small or niche launches). Nitro v3 (Dec 24–25, out of window). CodeRabbit Individual Developer credits (pricing change for an unlisted tool). Base44 Dec 28–29 updates, Netlify Agent Runners steering and Qwen Code 0.35.0 (incremental). Vercel AI SDK, FastAPI, Astro, LangChain and n8n patches; LiteLLM v1.117.0-rc.1, Hermes Agent canary and Codex/Next.js pre-releases. Grok 4.8 (still limited to internal and trusted-partner beta testing per reports; no official public launch).

### Shutdown / rename watch
- No new shutdowns, renames or pricing changes among listed tools. Upcoming tomorrow, Dec 31: Lovable first mobile-app prompt free up to 20 credits ([Lovable](https://lovable.dev/blog/native-mobile-apps-in-lovable)); Copilot automatic Adaptive code review 30% off ends 23:59 PT ([GitHub](https://github.blog/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/)); Fish Audio Transcribe 1 retires, with later requests served as transcribe-2-pro ([Fish Audio](https://docs.fish.audio/developer-guide/models-pricing/migrate-from-transcribe-1.md)); raven-1 free period on Vercel AI Gateway ends ([Vercel](https://vercel.com/changelog/raven-1-now-available-on-ai-gateway-for-free)). Later: ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027; Cline credits/ClinePass end Jan 15, 2027.

## 2026-12-31 (daily release scan, covering Dec 29–31)

### Releases feed
- **Added:** Alibaba Qwen-Audio-4 (2026-12-30) — full-duplex Qwen-Audio-4-Live voice model with background task delegation, Qwen-Audio-4-ASR speech recognition with speaker diarization, and Qwen-Audio-4-TTS with voice cloning. Previously skipped because no official confirmation of the full family was found; official release notes now list all three on Dec 30. Official: [Alibaba Cloud Model Studio](https://www.alibabacloud.com/help/en/model-studio/newly-released-models), [Qwen on X](https://x.com/Alibaba_Qwen/status/2138470285439598687).
- **Added:** China Telecom Xing4.1-Flash (2026-12-30) — Apache-2.0 285B-total / 17B-active MoE for agentic coding, native 1M-token context; the full release following Xing4.1-Preview. Official: [Hugging Face](https://huggingface.co/XingChen-AGI/Xing4.1-Flash).
- **Added:** Ant Group (inclusionAI) LLaDA3.0-Air-Preview (2026-12-30) — MIT-licensed vision-language preview built on 124B-A5.5B Ling-3.2-Air, with Self-Spec decoding that needs no separate draft model; distinct from the previously added LLaDA3.0-Live speech model. Official: [Hugging Face](https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview).

### Ranking slots
- No new ranking tools added. Video Generation already has 7 verified tools; PixVerse filled the slot Sora left on Dec 15. Today's releases are downloadable models or hosted models in already covered categories.

### Listing fixes
- None needed. Official pages still match the checked listings for Lovable, GitHub Copilot, Cline, ElevenLabs and Supabase. None of the ranked listings quotes the Lovable mobile-app promo, Copilot Adaptive code review discount, Fish Audio Transcribe 1 or raven-1 free period. The two older release-feed entries that mention the Lovable and Copilot promotions are dated historical announcements with explicit end dates, so they were left unchanged.

### Scanned but not added
- Previously added: Qwen-Image-3.5, MiniCPM-o 5.5 weights, MAGI-2.5, MAGI-2 weights and Codex Cloud iPhone previews. inclusionAI GroovaMusic, ByteDance DreamLite2, Ai Forever Kandinsky3D-geo and Kanti Tiny (niche or restricted-license models). ByteDance SeedWorld (invite-only). Render Anything, Lusor and Tesser (smaller projects); Unsloth Creative Studio (beta).
- Grok 5 (Dec 30; renamed model reported as limited to select beta users, with no public release or API). Amazon Bedrock Managed Agents for OpenAI (earlier launch, not new). Azure availability of GPT-6.3 Astra and Claude Opus 5.6 / Sonnet 5.6, and Kimi K3.2 Flash on Netlify, Vercel and Modal (distribution of existing models). Antigravity CLI 1.6.5–1.6.7, Devin 2026.12.30, Grok Build 2.0.31, Qwen Code 0.35.0–0.35.1, OpenCode 2.7.0, Daytona and Langfuse updates (incremental). Antigravity remote conversation forking and MCP Apps, LangSmith CLI rebuild, Cloudflare Access post-quantum JWT signing and Basin SQL functions (incremental or niche). Anthropic data-retention change for Claude Opus 5.6 (policy change, not a release or pricing change).

### Shutdown / rename watch
- No new shutdowns, renames or pricing changes among listed tools. Dec 31 changes: Lovable first mobile-app prompt free up to 20 credits ([Lovable](https://lovable.dev/blog/native-mobile-apps-in-lovable)); Copilot automatic Adaptive code review 30% off ends 23:59 PT ([GitHub](https://github.blog/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/)); Fish Audio Transcribe 1 retires, with later requests served as transcribe-2-pro ([Fish Audio](https://docs.fish.audio/developer-guide/models-pricing/migrate-from-transcribe-1.md)); raven-1 free period on Vercel AI Gateway ends ([Vercel](https://vercel.com/changelog/raven-1-now-available-on-ai-gateway-for-free)). Reported Dec 31 closures of Google Jules and Rocket.new do not affect listed tools. Upcoming: Gemini 3.8 Flash and 3.6 Flash introductory pricing ends after Dec 31 (Gemini API listing uses generic pricing); ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027; Cline credits/ClinePass end Jan 15, 2027.

## 2027-01-01 (daily release scan, covering Dec 30–Jan 1)

### Releases feed
- **Added:** River AI River-1 Base (2026-12-31) — 2.66T-total / 52.8B-active MoE pretrained from scratch, native 1M-token context; a base model for completion rather than an instruction-tuned chat model, released under the custom River Open Model License, which requires distributed derivative models to include "River" in their name. Official: [Hugging Face](https://huggingface.co/riverai-org/River-1-Base), [River AI on X](https://x.com/river_ai_inc/status/2138699333369495631).
- **Added:** Agnes AI Agnes 3.1 Pro and Flash (2026-12-31) — multimodal MoE models for agentic coding and reasoning, with about 1M-token context, image and video input and native tool calling. Pro's language model is about 147B / 8.3B active under the Qwen Community License 1.0; Flash's is about 42B / 4.4B active under Apache 2.0. Official: [Agnes 3.1 Flash](https://huggingface.co/Agnes-AI/Agnes-3.1-Flash), [Agnes 3.1 Pro](https://huggingface.co/Agnes-AI/Agnes-3.1-Pro), [Agnes AI on X](https://x.com/agnesai_sapiens/status/2138698646824862025).

### Ranking slots
- No new ranking tools added. Video Generation already has 7 verified tools; PixVerse filled the slot Sora left on Dec 15. Today's releases are downloadable models in already covered categories.

### Listing fixes
- None needed. Official pages still match the checked listings for Lovable, GitHub Copilot, Cline, ElevenLabs, Supabase, Grok Build, Devin Desktop and Mistral AI. Gemini 3.8 Flash and Gemini 3.6 Flash introductory pricing ended after Dec 31, 2026; since Jan 1 both cost $1.50 input / $7.50 output per million tokens on the standard paid tier ([Google](https://ai.google.dev/gemini-api/docs/pricing)). No ranked listing or release-feed entry quotes the old introductory prices; the Gemini API listing uses generic pricing.

### Scanned but not added
- Previously added: Qwen-Audio-4, Xing4.1-Flash, LLaDA3.0-Air-Preview, Qwen-Image-3.5 and MiniCPM-o 5.5 weights. Previously skipped: inclusionAI GroovaMusic, ByteDance DreamLite2, Ai Forever Kandinsky3D-geo and ByteDance SeedWorld (invite-only).
- Grok 5 (officially announced Dec 31, but still a [closed beta](https://grok.com/grok-5-beta) limited to select users; no full public release). Microsoft TRELLIS.3 (inference code only; pretrained weights not released). NVIDIA SceneAnything and Tencent Joi C1-Avatar (niche 3D and avatar models; Joi has regional license restrictions). PixVerse Cinematic Mode in ChatGPT, OpenCode Browse in Firefox, Cloudflare Access and Basin SQL updates, and vLLM-Omni 0.36 (incremental). Kimi K3.2 Flash on Amazon Bedrock (distribution of an existing model). Microsoft Copilot credit pack price increase (not the listed GitHub Copilot plans). Anthropic and OpenAI privacy reports (not releases or pricing changes).

### Shutdown / rename watch
- No new shutdowns, renames or pricing changes among listed tools. Jan 1: Gemini 3.8 Flash and 3.6 Flash moved to standard pricing ([Google](https://ai.google.dev/gemini-api/docs/pricing)); the Dec 31 Lovable mobile-app promo, Copilot Adaptive code review discount and raven-1 free period have ended, and Fish Audio Transcribe 1 has retired. Mistral Codestral 25.08 retired Dec 31 ([Mistral](https://docs.mistral.ai/models/codestral-25-08)); the Mistral AI listing does not reference it. Upcoming: ChatGPT Legacy Read Aloud voices retire Jan 5, 2027; Gemini 4 cache-write pricing Jan 12, 2027; Cline credits/ClinePass end Jan 15, 2027 ([Cline](https://cline.bot); open-source Cline remains available under Apache 2.0).
