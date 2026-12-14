# 2x.poly — channel roadmap (Dec 2026)

## Where we are (11 Dec 2026, read logged in)
- **@2x.poly:** 62 followers and 6 reels in 32 days. The bio is good: "Everything doubles. Nobody is ready. 💀 ×2 EVERY DAY in 3D 📈 Your idea could be next 👇".
- **Views (logged in), not likes:**

  | Reel | Posted | Views | Likes |
  |---|---|---|---|
  | rizz | 9 Nov | 15.8k | 1,017 |
  | yams | 10 Nov | 2,128 | 104 |
  | Wi-Fi | 13 Nov | 1,974 | 85 |
  | drip | 24 Nov | 2,091 | 67 |
  | luck | 5 Dec | 2,342 | 49 |
  | hype men | 11 Dec | 2,350 (14 Dec) | 81 |
  | domino slam | 14 Dec | (check at 24 h) | |

  Views are **flat at ~2k**, not falling. Every reel since rizz stalls in Instagram's first test pool, and none gets pushed past it. Likes per view are falling, from 5 % (yams) to 2 % (luck), so the early viewers react less each time.
- **Old-style reels are retired (owner, 11 Dec 2026):** laziness, mum's cooking and afro will **not** be posted. Only the hype-men style (polystoriesdaily-style, built on `kit/`) goes out from now on.
- **Benchmark (@polystoriesdaily, same format), 11 Dec:**
  - 114k followers from 20 posts, about one a day. Higgsfield is their creative partner (a link in the bio).
  - Views of their 18 reels: 14.6M, 4.9M, 4.7M, 4.6M, 4.2M, 3.7M, 3.5M, 3M, 2.5M, 2.4M, 1.9M, 1.7M, 1.2M, 1.1M, 873k, 523k, 212k, 37k. The 37k one is the newest, a screen-capture "making of".
  - Their median reel gets about 2.4M views, roughly 1,000× ours. A flop for them is still 200k.
  - Their best premises are **physical escalations that end at cosmic scale** (loudness, punches, kicks, weight → black hole). The **sound itself** is part of the premise.

**Diagnosis:**
1. **Volume.** There's one post every 6 days; the benchmark posts daily. Each post is one ticket out of the ~2k test pool, so we need many more tries.
2. **Premise type.** Since rizz, the premises are personal traits (luck, drip, laziness). They don't escalate into a spectacle you can see with the sound off.
3. **No loop.** We aren't measuring hook hold or shares, and we aren't using the comments.

The quality is already there. The channel needs more tries, better premises, and a feedback loop.

---

## Phase 0 — This week
- [x] **Post hype men** (posted 11 Dec with a custom cover). The old-style backlog is dropped; next posts are new kit episodes, **one every other day**.
- [ ] **Post every reel to TikTok and YouTube Shorts too** (same file, no watermark, 9:16). On IG with 62 followers, new reels only reach a small test audience. TikTok and Shorts test new accounts on a wider one.
- [ ] **Caption template:**
  - The premise as the first line ("What if your hype men doubled every day?").
  - "What should he double next? 👇"
  - 4–5 tags: **#bomboclat** (the niche's own tag), #whatif, #3danimation, #lowpoly, plus one topic tag.
- [ ] **Pin** your best 3 reels on the profile (rizz, hype, then the next winner).
- [ ] **Start the tracking sheet** (see "The weekly loop"). Paste each reel's Insights numbers at 24 h and 7 days.

## The posting pipeline (every reel)
Claude runs the production steps without stopping: script, voices, `kit/run.sh all`, cover, caption. It then lines the post up in Instagram, and the owner gives one "yes" per post before Share.

1. **Make:** `python3 kit/new_episode.py` → write the episode → `../kit/run.sh voices` → `../kit/run.sh all` (all gates pass) → phone copy to the owner.
2. **Cover:** a clean frame rendered from the engine with no captions, stat card or diary, showing the biggest visual gag. Add the title in Arial Black in the middle 3:4 (the profile grid crop is y 240–1680 of 1920), with the subject in bright green. Save it as `videos/covers/<slug>_cover.jpg`.
3. **Caption:** `videos/covers/<slug>_caption.txt`. It holds the premise line, a two-line Day 1 → final-day contrast, "What should he double next? 👇", and 4–5 tags: #bomboclat #whatif #3danimation #lowpoly plus one topic tag.
4. **Post** (instagram.com in the in-app browser, signed in):
   - Create → Post. The owner drops in the MP4, because the browser can't attach files.
   - Crop: **Original**.
   - Edit: Cover photo → Select From Computer. The owner picks the cover.
   - Paste the caption. The AI label and scheduling stay off.
   - Share, after the owner's yes for that post.
4b. **Hands-free posting (Instagram API).** Once it's set up, `python3 kit/post_reel.py prepare <slug>` uploads the reel, caption and cover through Instagram's official API and waits until it's processed. `publish <id>` makes it live, after the owner's yes. **Set up and working (11 Dec 2026).** How it was set up, in case it needs redoing:
   1. developers.facebook.com → register as a developer → **Create app** "2x.poly poster" (id 1733971095035779), use case **"Manage messaging & content on Instagram"**, no business at first.
   2. Meta now requires a **business portfolio** ("2x poly"; new Facebook accounts must wait ~1 h). Then **App roles → Roles → Add people → Instagram tester → 2x.poly**, and accept it in Instagram → Settings → Apps and websites → Tester invitations.
   3. Use cases → Instagram API → **API setup with Unified login** → **Create new configuration** (system-user token, never expires) → **Generate token** next to 2x.poly. The pop-up only opens from the owner's own click.
   4. Copy the token, then run `security add-generic-password -U -a "$USER" -s instagram -w "$(pbpaste)"`. Don't use the interactive `-w` prompt: it cuts the token off at 128 characters. Confirm with `python3 kit/post_reel.py whoami x`.
5. **Track:** read views and likes at 24 h and 7 days from the reels tab (logged in), and add them to the table above.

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
| End of Dec 2026 | 500 | 4/week on IG + TikTok + Shorts | episode kit built; 4+ new-style episodes posted |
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
