# 2x.poly — channel roadmap (Dec 2026)

## Where we are (11 Dec 2026)
- **@2x.poly:** 62 followers and 5 reels in 31 days. The bio is good: "Everything doubles. Nobody is ready. 💀 ×2 EVERY DAY in 3D 📈 Your idea could be next 👇".
- **Likes per reel are falling:**

  | Reel | Posted | Likes |
  |---|---|---|
  | rizz | 9 Nov | 1,017 |
  | yams | 10 Nov | 104 |
  | (reel of 13 Nov) | 13 Nov | 85 |
  | drip | 24 Nov | 67 |
  | luck | 5 Dec | 49 |

  The views are hidden when logged out, so likes are the only proxy here.
- **Finished but not posted:** hype men (best one yet), Wi-Fi, laziness, mum's cooking. Afro is in progress.
- **Benchmark (@polystoriesdaily, same format):**
  - 16 reels in 21 days (23 Oct – 12 Nov), so about one a day.
  - One went huge: "bomboclat twice as loud" got 14.6M views and 1.18M likes.
  - The rest got 60k–430k likes.
  - They had a paid tool sponsor (Higgsfield) by day 18.
  - Their best premises are **physical escalations that end at cosmic scale** (loudness, punches, kicks, weight → black hole). The **sound itself** is part of the premise.

**Diagnosis:**
1. **Volume.** There's one post every 6 days; the benchmark posts daily. Hits are rare (about 1 in 16), so we need many more tries.
2. **Premise type.** Since rizz, the premises are personal traits (luck, drip, laziness). They don't escalate into a spectacle you can see with the sound off.
3. **No loop.** We aren't measuring hook hold or shares, and we aren't using the comments.

The quality is already there. The channel needs more tries, better premises, and a feedback loop.

---

## Phase 0 — This week: post the backlog
- [ ] **Post hype men first** (strongest: 12 bomboclats, crowd chants, new look). Then Wi-Fi, laziness and mum's cooking, **one every other day**, not all at once.
- [ ] **Post every reel to TikTok and YouTube Shorts too** (same file, no watermark, 9:16). On IG with 62 followers, new reels only reach a small test audience. TikTok and Shorts test new accounts on a wider one.
- [ ] **Caption template:**
  - The premise as the first line ("What if your hype men doubled every day?").
  - "What should he double next? 👇"
  - 4–5 tags: **#bomboclat** (the niche's own tag), #whatif, #3danimation, #lowpoly, plus one topic tag.
- [ ] **Pin** your best 3 reels on the profile (rizz, hype, then the next winner).
- [ ] **Start the tracking sheet** (see "The weekly loop"). Paste each reel's Insights numbers at 24 h and 7 days.

## Phase 1 — Weeks 1–4: find the hit (target: 3–4 reels a week)
**1. Make production 3× faster.** Today one episode takes several sessions. Video rendering only takes ~3 min (82 ms a frame), so it isn't the bottleneck; scripting and fixing are.
- [x] Turn `hype-src` into a reusable **episode kit** (`kit/`, done 11 Dec 2026; see kit/README.md). It holds:
  - the rig and expressions, crowds and props;
  - `shot()`, the grades and the stat card;
  - the audio pipeline: TTS → timeline → mix → Scribe → captions;
  - collide.js and qa_final.py.

  A new episode then only needs its own script, scenes and shot list.
- [ ] **A set library:** yard, street, office, car park, stadium, city, island, library and dentist are already built. Re-dress them (colours, props, time of day) instead of building from zero. The "never repeat" rule still applies, so change the location *role*, not just the paint.
- [ ] **Two formats:**
  - **Main episode** (60–75 s, full ladder to cosmic scale): 1–2 a week.
  - **Short** (20–35 s, 3–4 doublings, one gag, reused sets): 2 a week. Shorts test premises cheaply; the winners become main episodes.
- [ ] **Generate voices in batches:** write and generate a week of scripts in one session.

**2. Better premises.** Every new idea must pass all of these:
- **Physical and visible.** It escalates into a spectacle that reads with the sound off.
- **Ends at cosmic scale.** The last days break the island, then the planet, then space.
- **A signature sound** that doubles too (the HUSS lesson, §8c), so the audio gag grows with the visuals.
- **Jamaican at the core:** patois lines and local culture, not just an accent on a generic joke.
- **One quotable deadpan line** and a payoff that flips the premise.

**Idea bank** (all new, none repeat our past settings or gags):

| Premise | Signature sound | Ladder to cosmic | Payoff |
|---|---|---|---|
| Your **domino slam** doubled every day | the slam CRACK | table → yard → street cracks → Kingston quake → island splits | everyone else at the table is still waiting for him to play |
| Your **kiss-teeth (steups)** doubled every day | "tchuups" | a breeze → leaves fly → umbrellas → hurricane named after him → strips the Moon | his mum kisses her teeth once and it's louder |
| Your **sound system bass** doubled every day | "BOOM" drop | windows rattle → cars hop → sea ripples → seismographs → Earth wobbles off orbit | the neighbour still asks him to turn it up |
| Your **scotch bonnet heat** doubled every day | "HAAAH" | sweat → steam → melts the pot → boils the sea → he lights the Sun | his granny eats it and says "needs pepper" |
| Your **jump** doubled every day | the "boing" plus a BOMBOCLAT on landing | roof → clouds → airliner → ISS → he lands on the Moon | he still can't reach the top cupboard at home |
| Your **sneaker squeak** doubled every day | the squeak | heads turn → glass cracks → dogs howl → whales answer → aliens complain | he finally gets quiet shoes and nobody notices him |
| Your **alarm clock snooze** doubled every day | the "BEEP" | 5 min → misses the day → a month → wakes up in 2090 | he is still late |
| Your **patty order** doubled every day | the "one patty please" ding | a box → a van → a ship → the island runs out of flour → patties orbit Earth | he only wanted one |

**3. Hook tests** (the first 1.5 s decides everything):
- **A. Cold open:** a 1-second flash of the final day's spectacle, then "Day 1".
- **B. Straight in:** Day 1 action and the stat card from frame 1, with the premise as on-screen text.

Alternate A and B for 4 reels each, then compare the share of viewers still watching at 3 s.

**4. Use the comments.**
- The bio promises "Your idea could be next". Deliver on it: pin a comment asking for ideas.
- Every 4th reel is a commenter's idea, credited on screen ("Idea: @name"). This drives comments, shares and repeat viewers.

## Phase 2 — Months 2–3: double down on what works
- **Sequels and series** of the top 2 performers: "Part 2", "Day 100", "...but it's Dougie this time".
- **Grow the cast:** Kevin (hero, always speaks) and Dougie (hype man, BOMBOCLAT) become recurring characters people follow. Every reel adds one new side character, never reused (never-repeat rule).
- **A signature ending:** one recognisable final beat format (like the hype END: deadpan Kevin plus a twist) that viewers learn to wait for.
- **Collabs:** duet or remix with other 3D and what-if creators, and offer our sets as a "fight" crossover.
- **Pace:** stay at 4–5 a week. Volume plus the winning premise type is how the 1-in-16 hit happens.

## Phase 3 — Months 3–6: monetize and scale
- **A media kit** once a reel passes 1M views: reach, the audience mix, the best reels, rates. Pitch 3D, AI-video and gaming brands, the same lane as the benchmark's Higgsfield deal.
- **Platform payouts:** apply when eligible (TikTok creator rewards, the YouTube Partner Program for Shorts). Check the current thresholds when we get close; they change.
- **Long-form YouTube:** a monthly "every 2x episode" compilation (10–15 min) for watch-time revenue.
- **Merch, once there's a catchphrase people quote:** the stat card ("×2 DAILY"), Dougie's horn, Kevin's lines.
- **A second format** to protect against algorithm swings: "What if X *halved* every day?" or "Every time he says it, it gets 2× louder"-style instant escalations.

---

## The weekly loop (every Sunday, 20 minutes)
**1. The sheet.** One row per reel, with these columns:
- date and premise;
- hook type (A or B);
- length;
- views at 24 h and 7 days;
- % still watching at 3 s;
- average watch time;
- shares, saves, follows gained;
- top comment.

**2. Read it.**
- The **3-second hold** grades the hook.
- **Average watch time ÷ length** grades the pacing.
- **Shares per 1k views** grades the premise; shares are what make a reel spread.

**3. Decide.** Kill the weakest premise type, make a sequel to the best one, and pick next week's 4 premises from the idea bank and the comments.

**4. Paste the numbers here.** Paste the Insights screenshots or numbers into the chat and I'll log them and adjust the plan. I can't see view counts from outside the account.

## Targets
| By | Followers | Cadence | Milestone |
|---|---|---|---|
| End of Dec 2026 | 500 | 4/week on IG + TikTok + Shorts | episode kit built; all 4 backlog reels posted |
| End of Jan 2027 | 5k | 4–5/week | first reel past 100k views; the winning premise type identified |
| End of Mar 2027 | 50k | 5/week | a sequel series; first brand conversation |
| End of Jun 2027 | 250k+ | 5/week + monthly long-form | sponsor deals; platform payouts |

These are stretch targets, not forecasts. One hit can move them by months either way. What we control is the **number of good tries per week**.

## What stays the same (our edge)
- The quality bar in MASTER_PROMPT §4, §7 and §9:
  - nothing passes through anything;
  - faces always visible;
  - jokes readable with the sound off;
  - music always audible;
  - full QA before every post.
- The hero is strictly Jamaican and speaks real lines; every BOMBOCLAT is delivered the reference way (§9.26).
- No AI slop look: our own 3D engine is the moat. It's why the reels look premium next to generated video.
