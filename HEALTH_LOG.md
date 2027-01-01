# Vibe Ranked health log

Daily automated health check of viberanked.com. Newest entries at the bottom.

## 2026-10-18 15:05 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 70 URLs in sitemap-0.xml: 200
- 114 outbound tool links: all 200 or 403 (bot-blocking), none broken
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (viberanked-74dq8n5it, 14h old): Ready
- Housekeeping: local main had a duplicate of the already-pushed Railway affiliate commit and was 3 behind origin; rebased onto origin/main (duplicate dropped, no content lost). Now at efd46d0, in sync.

## 2026-10-19 15:12 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 70 URLs in sitemap-0.xml: 200
- 113 outbound tool links: all 200 or 403 (bot-blocking), none broken
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (viberanked-3q68remsb, 51m old, from 188caa2 release scan): Ready
- Local main in sync with origin/main; no fixes needed.

## 2026-10-20 15:03 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 75 URLs in sitemap-0.xml: 200
- 117 outbound tool links: all 200 or 403 (bot-blocking). One quirk: the Meta Muse Glimmer 30B research page returns 400 to a browser-style user agent but 200 to a plain client (Meta bot filtering); the page is live, so no change made.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (viberanked-3bpv3oa8j, 44m old, from 74d7078 release scan): Ready
- Local main in sync with origin/main; no fixes needed.

## 2026-10-21 15:02 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 75 URLs in sitemap-0.xml: 200
- 122 outbound links: all 200 or 403 (bot-blocking), except the known Meta Muse Glimmer 30B page quirk (400 to browser UA, 200 to plain client; page is live, no change)
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (viberanked-3l6a1lsmx, 38m old, from 5ca924d release scan): Ready
- Local main in sync with origin/main; no fixes needed.

## 2026-10-22 15:07 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 75 URLs in sitemap-0.xml: 200
- 125 outbound links: all 200 or 403 (bot-blocking), except the known Meta Muse Glimmer 30B page quirk (400 to browser UA, 200 to plain client; page is live, no change)
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (viberanked-bnkwd456r, ~50m old, from 6a7dea2 release scan): Ready (GitHub deployment status success; Vercel CLI not installed on box, checked via GitHub deployments API)
- Local main in sync with origin/main; no fixes needed.

## 2026-10-23 15:10 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 75 URLs in sitemap-0.xml: 200
- 130 outbound links: all 200 or 403 (bot-blocking), none broken (Meta Muse Glimmer quirk did not reproduce today)
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (viberanked-57i11119n, ~48m old, from 24b2c8c release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-10-24 15:05 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 75 URLs in sitemap-0.xml: 200
- 130 outbound links: all 200 or 403 (bot-blocking), none broken
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (viberanked-57i11119n, from 24b2c8c release scan, ~25h old; no new commits since): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-10-25 15:05 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 75 URLs in sitemap-0.xml: 200
- 132 outbound links: all 200 or 403 (bot-blocking); Meta Muse Glimmer page returned 400 with the Chrome UA (known UA quirk) but 200 on recheck with Safari and default UA
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 24b2c8c, ~49h old; no new commits since): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-10-26 15:05 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 75 URLs in sitemap-0.xml: 200
- 134 outbound links: all 200 or 403 (bot-blocking); Meta Muse Glimmer page returned 400 with the Chrome UA (known UA quirk) but 200 on recheck with default UA
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (viberanked-ql7c7wtim, from b724785 release scan, ~40m old): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-10-27 15:05 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 75 URLs in sitemap-0.xml: 200
- 139 outbound links: all 200 or 403 (bot-blocking) after recheck; transient first-pass failures: zed.dev 503, hailuoai.video and /subscribe timed out, Meta Muse Glimmer 400 (known Chrome UA quirk). All returned 200 on recheck (hailuoai.video is intermittently slow/timing out; watch it).
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from f46cea3 release scan, ~40m old): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-10-28 15:03 UTC — 1 issue found and fixed
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 93 URLs in sitemap-0.xml: 200
- 142 outbound links: all 200 or 403 except **ElevenLabs affiliate link https://try.elevenlabs.io/ht68ybbyb6h → 404 "Link not found"** (confirmed with multiple UAs). Fixed by removing affiliateUrl so ElevenLabs buttons fall back to https://elevenlabs.io; the referral link needs to be re-copied from the PartnerStack dashboard. Transient: Meta Muse Glimmer 400 (known Chrome UA quirk) and ai.google.dev 302s, all 200 on recheck.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 3359171, this fix): Ready (GitHub deployment status success); live /tool/elevenlabs/ now links to https://elevenlabs.io. Re-verified home and sitemap 200.

## 2026-10-29 15:05 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 93 URLs in sitemap-0.xml: 200
- 149 outbound links: all 200 or 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk), 200 on recheck with default UA. ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from e400554 release scan, ~45m old): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-10-30 15:10 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 93 URLs in sitemap-0.xml: 200
- 153 outbound links: all 200 or 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk), 200 on recheck with default UA. ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from e01b974 release scan, ~50m old): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-10-31 15:05 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 93 URLs in sitemap-0.xml: 200
- 157 outbound links: all 200 or 403 (bot-blocking) after recheck; transient: vapi.ai timed out once (200 on recheck, affiliate link 200), Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 3e83986): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-01 15:00 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 93 URLs in sitemap-0.xml: 200
- 153 outbound links: all 200 or 403 (bot-blocking) after recheck; transient: supabase.com/pricing timed out once (200 on recheck), Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj resolves on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from ba3760b): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-02 15:05 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 105 URLs in sitemap-0.xml: 200 (up from 93 after the new compare/best pages)
- 156 outbound links: all 200 or 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 14761f5 release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-03 15:05 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 105 URLs in sitemap-0.xml: 200 (transient: /compare/v0-vs-replit/ timed out once, 200 on two rechecks)
- 166 outbound URLs: all 200 or 403 (bot-blocking); support.google.com/flow help page returned 429 rate-limit once (rechecked below). ElevenLabs affiliate link ...ht68ybbyb6hj checked with GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from dfc36f5 release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-04 15:15 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 105 URLs in sitemap-0.xml: 200
- 167 outbound URLs: all 200 or 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj checked with GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from d7c2217 release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-05 15:05 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 105 URLs in sitemap-0.xml: 200 (transient: /compare/claude-code-vs-devin-desktop/ timed out once, 200 on two rechecks)
- 171 outbound URLs: all 200 or 403 (bot-blocking); ai.google.dev AI Studio build-mode doc timed out once (200 on recheck); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from bb90563 release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-06 15:10 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 105 URLs in sitemap-0.xml: 200
- 177 outbound URLs: all 200 or 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 8119027 release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-07 15:04 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 105 URLs in sitemap-0.xml: 200
- 177 outbound URLs: all 200 or 403 (bot-blocking); support.google.com/flow help page returns 404 on HEAD but 200 on GET (same HEAD quirk as ElevenLabs). Meta Muse Glimmer 200 with default UA. ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 0937a74): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-08 15:00 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 105 URLs in sitemap-0.xml: 200
- 173 outbound URLs: 158× 200, 14× 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 04cd221): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-09 15:09 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 115 URLs in sitemap-0.xml: 200
- 174 outbound URLs: 160× 200, 14× 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from b7f1929): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-10 15:01 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 115 URLs in sitemap-0.xml: 200
- 181 outbound URLs: 167× 200, 14× 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA); replit.com/pricing incomplete read once (200 on retry). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 9dad2b4): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-11 15:09 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 115 URLs in sitemap-0.xml: 200
- 186 outbound URLs: 170× 200, 16× 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 717ffda release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-12 15:07 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 115 URLs in sitemap-0.xml: 200
- 186 outbound URLs: 171× 200, 15× 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA); kuaishou.com Kling 4.0 IR page timed out once with Chrome UA (200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from dbc70d6 release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-13 15:03 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 115 URLs in sitemap-0.xml: 200
- 195 outbound URLs: 179× 200, 16× 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 5b0cf07 release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-14 15:01 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 115 URLs in sitemap-0.xml: 200
- 195 outbound URLs: 179× 200, 16× 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 59d77e8 health check): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-15 15:18 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 115 URLs in sitemap-0.xml: 200
- 195 outbound URLs: 180× 200, 15× 403 (bot-blocking); Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from d881d22 health check): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-16 15:18 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 199 outbound URLs: 182× 200, 16× 403 (bot-blocking); official Hy4 flash page https://hy.tencent.ai/research/hy4-flash returns 567 from TencentEdgeOne (entire hy.tencent.ai domain blocked from this checker; page is live in public sources, treated like a 403 bot-block). Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 584b650 release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-17 15:18 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 199 outbound URLs: 182× 200, 15× 403 (bot-blocking); official Hy4 flash page https://hy.tencent.ai/research/hy4-flash returns 567 from TencentEdgeOne (entire hy.tencent.ai domain blocked from this checker; page is live in public sources, treated like a 403 bot-block). Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from fa5173a release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-18 15:26 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 216 outbound URLs: 199× 200, 15× 403 (bot-blocking); official Hy4 flash page https://hy.tencent.ai/research/hy4-flash and the Tencent Hy4 announcement https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (hy.tencent.ai and www.tencent.com, including the tencent.com homepage, are blocked from this checker; both pages are live in public sources, treated like a 403 bot-block). Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from ca139d9 release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-19 15:22 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 220 outbound URLs: 203× 200, 16× 403 (bot-blocking, including the new Perplexity Orchestrator post); official Tencent Hy4 announcement https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (www.tencent.com, including the homepage, is blocked from this checker; page is live in public sources, treated like a 403 bot-block). Official Hy4 flash page https://hy.tencent.ai/research/hy4-flash returned 200 today. Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from b55f091 release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-20 15:27 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 228 outbound URLs: 211× 200, 16× 403 (bot-blocking); official Hy4 flash page https://hy.tencent.ai/research/hy4-flash returns 567 from TencentEdgeOne (hy.tencent.ai is intermittently blocked from this checker; page is live in public sources, treated like a 403 bot-block). Official Tencent Hy4 announcement on www.tencent.com returned 200 today. Meta Muse Glimmer 400 with Chrome UA (known UA quirk, 200 with default UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from fc4777b release scan): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-21 15:23 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 228 outbound URLs: 218× 200, 8× 403 (bot-blocking); official Hy4 flash page https://hy.tencent.ai/research/hy4-flash and the Tencent Hy4 announcement https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (hy.tencent.ai and www.tencent.com are blocked from this checker; both pages are live in public sources, treated like a 403 bot-block). Meta Muse Glimmer 400 quirk did not reproduce today (200 with Chrome UA). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 242df86 health check): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-22 15:23 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 228 outbound URLs: 218× 200, 8× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 0b31d89): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-23 15:20 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 235 outbound URLs: 225× 200, 8× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 1cc2ee7): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-24 15:26 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 244 outbound URLs: 235× 200, 8× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from b5bcb06): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-25 15:24 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 252 outbound URLs: 241× 200, 9× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 9119afe): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-26 15:18 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 259 outbound URLs: 248× 200, 10× 403 (bot-blocking); official page https://hy.tencent.ai/research/hy4-flash returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 9ad71d2): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-27 15:23 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 265 outbound URLs: 254× 200, 10× 403 (bot-blocking); official page https://hy.tencent.ai/research/hy4-flash returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from f50e341): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-28 15:24 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 265 outbound URLs: 255× 200, 9× 403 (bot-blocking); official page https://hy.tencent.ai/research/hy4-flash returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from eba6018): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-29 15:18 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 265 outbound URLs: 252× 200, 11× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 9b83233): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-11-30 15:28 UTC — Issues found
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 268 outbound URLs: 256× 200, 9× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET. FAILURES: 504 https://www.alibabacloud.com/help/en/model-studio/qwen-audio-3-1-live.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 15f5c40): Ready (GitHub deployment status success)
- Local main in sync with origin/main; see failures above.

## 2026-12-01 15:20 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 274 outbound URLs: 264× 200, 8× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from db429bc): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-02 15:18 UTC — Issues found
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 284 outbound URLs: 271× 200, 11× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET. FAILURES: 500 http://changelog.qoder.com/app.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 02a31ee): Ready (GitHub deployment status success)
- Local main in sync with origin/main; see failures above.

## 2026-12-03 15:24 UTC — Issues found
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 290 outbound URLs: 277× 200, 10× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET. FAILURES: 500 http://changelog.qoder.com/app.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 043e8b4): Ready (GitHub deployment status success)
- Local main in sync with origin/main; see failures above.

## 2026-12-04 15:26 UTC — Issues found
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 298 outbound URLs: 286× 200, 9× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET. FAILURES: 500 http://changelog.qoder.com/app.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 36aaee4): Ready (GitHub deployment status success)
- Local main in sync with origin/main; see failures above.

## 2026-12-05 15:25 UTC — Issues found
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 298 outbound URLs: 285× 200, 10× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET. FAILURES: 500 http://changelog.qoder.com/app.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 367efdc): Ready (GitHub deployment status success)
- Local main in sync with origin/main; see failures above.

## 2026-12-06 15:24 UTC — Issues found
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 127 URLs in sitemap-0.xml: 200
- 298 outbound URLs: 285× 200, 10× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET. FAILURES: 500 http://changelog.qoder.com/app.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from e3ce26a): Ready (GitHub deployment status success)
- Local main in sync with origin/main; see failures above.

## 2026-12-07 15:30 UTC — Issues found
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 132 URLs in sitemap-0.xml: 200
- 299 outbound URLs: 284× 200, 12× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET. FAILURES: 500 http://changelog.qoder.com/app.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 6e26d6e): Ready (GitHub deployment status success)
- Local main in sync with origin/main; see failures above.

## 2026-12-08 15:23 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 132 URLs in sitemap-0.xml: 200
- 306 outbound URLs: 294× 200, 10× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from d808438): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-09 15:19 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 132 URLs in sitemap-0.xml: 200
- 311 outbound URLs: 299× 200, 10× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 3f1f703): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-10 15:23 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 132 URLs in sitemap-0.xml: 200
- 318 outbound URLs: 304× 200, 13× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 5d8346e): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-11 15:24 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 132 URLs in sitemap-0.xml: 200
- 322 outbound URLs: 310× 200, 11× 403 (bot-blocking); official page https://hy.tencent.ai/research/hy4-flash returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 926fe22): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-12 15:20 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 132 URLs in sitemap-0.xml: 200
- 322 outbound URLs: 310× 200, 10× 403 (bot-blocking); https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ and https://hy.tencent.ai/research/hy4-flash return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 55b7b45): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-13 15:20 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 132 URLs in sitemap-0.xml: 200
- 322 outbound URLs: 308× 200, 12× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 9a57f04): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-14 15:29 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 136 URLs in sitemap-0.xml: 200
- 326 outbound URLs: 314× 200, 11× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 4b2d412): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-15 15:25 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 137 URLs in sitemap-0.xml: 200
- 334 outbound URLs: 319× 200, 14× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 8768b71): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-16 15:26 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 137 URLs in sitemap-0.xml: 200
- 343 outbound URLs: 328× 200, 14× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 29ec6ba): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-17 15:24 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 137 URLs in sitemap-0.xml: 200
- 351 outbound URLs: 335× 200, 14× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from d96f689): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-18 15:25 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 137 URLs in sitemap-0.xml: 200
- 362 outbound URLs: 345× 200, 16× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 49a559f): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-19 15:23 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 137 URLs in sitemap-0.xml: 200
- 362 outbound URLs: 345× 200, 16× 403 (bot-blocking); official page https://hy.tencent.ai/research/hy4-flash returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 41dac16): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-20 15:19 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 137 URLs in sitemap-0.xml: 200
- 362 outbound URLs: 344× 200, 17× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 873899a): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-21 15:22 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 144 URLs in sitemap-0.xml: 200
- 371 outbound URLs: 355× 200, 16× 403 (bot-blocking). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 2db946a): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-22 15:25 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 144 URLs in sitemap-0.xml: 200
- 378 outbound URLs: 356× 200, 21× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 07ce547): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-24 15:20 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 144 URLs in sitemap-0.xml: 200
- 385 outbound URLs: 362× 200, 21× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from b36cb81): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-25 15:20 UTC — Issues found
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 144 URLs in sitemap-0.xml: 200
- 388 outbound URLs: 365× 200, 21× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET. FAILURES: 503 https://www.kimi.ai/blog/kimi-k3-2-flash.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 4d8074c): Ready (GitHub deployment status success)
- Local main in sync with origin/main; see failures above.

## 2026-12-26 15:25 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 144 URLs in sitemap-0.xml: 200
- 388 outbound URLs: 366× 200, 21× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from eae6db6): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-27 15:26 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 144 URLs in sitemap-0.xml: 200
- 388 outbound URLs: 365× 200, 21× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 1abd933): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-28 15:26 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 147 URLs in sitemap-0.xml: 200
- 391 outbound URLs: 370× 200, 21× 403 (bot-blocking). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 7b15908): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-29 15:22 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 147 URLs in sitemap-0.xml: 200
- 395 outbound URLs: 372× 200, 21× 403 (bot-blocking); https://hy.tencent.ai/research/hy4-flash and https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ return 567 from TencentEdgeOne (blocked from this checker; pages are live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 4860cb2): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-30 15:28 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 147 URLs in sitemap-0.xml: 200
- 397 outbound URLs: 375× 200, 21× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from b62b833): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2026-12-31 15:22 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 147 URLs in sitemap-0.xml: 200
- 400 outbound URLs: 378× 200, 21× 403 (bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; page is live in public sources, treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from b8e2d4d): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.

## 2027-01-01 15:32 UTC — All healthy
- Home, /robots.txt, /llms.txt, /sitemap-index.xml: 200
- All 147 URLs in sitemap-0.xml: 200
- 402 outbound URLs: 380 resolved successfully, 19× 403 (bot-blocking), 2× 429 from Deepgram (Vercel Security Checkpoint, bot-blocking); official page https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/ returns 567 from TencentEdgeOne (blocked from this checker; treated like a 403 bot-block). ElevenLabs affiliate link ...ht68ybbyb6hj returns 200 on GET.
- POST /api/subscribe with invalid email: 400 (as expected)
- Latest Vercel production deploy (from 95cf2b2): Ready (GitHub deployment status success)
- Local main in sync with origin/main; no fixes needed.
