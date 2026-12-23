# 2x.poly — channel roadmap (Dec 2026)

## Where we are (11 Dec 2026, read logged in)
- **@2x.poly:** 62 followers and 6 reels in 32 days. The bio is good: "Everything doubles. Nobody is ready. 💀 ×2 EVERY DAY in 3D 📈 Your idea could be next 👇".
- **Numbers (14 Dec 2026, from Instagram's own insights).** The full log is `stats.csv`; `python3 kit/reel_stats.py table` prints the newest version of this table.

  | Reel | Posted | Length | Views | Likes /1k | **Shares /1k** | Saves /1k | Follows |
  |---|---|---|---|---|---|---|---|
  | rizz | 9 Nov | 58 s | 15,893 | 64 | **92** (1,463) | 5.7 | 48 |
  | yams | 10 Nov | 58 s | 2,132 | 49 | **86** (184) | 2.3 | 7 |
  | Wi-Fi | 13 Nov | 111 s | 1,976 | 43 | 5 (10) | 0.5 | 0 |
  | drip | 24 Nov | 96 s | 2,094 | 32 | 2 (5) | 1.0 | 0 |
  | luck | 5 Dec | 102 s | 2,346 | 21 | 0.4 (1) | 1.3 | 3 |
  | hype men | 11 Dec | 78 s | 2,351 | 34 | 4 (9) | 1.3 | 0 |
  | domino slam | 14 Dec | 75 s | 1,418 after 5 h | 49 | 0 so far | 1.4 | 0 |
  | bass | 16 Dec | 77 s | 1,984 after 9 h | 36 | 0.5 (1) | 2.5 | 1 |
  | forehead | 21 Dec | 60 s | unread (logged out); 43 likes at 51 h | | | | |
  | snoring | 23 Dec | 58 s | (check at 24 h) | | | | |

  98-99 % of views come from people who don't follow us, so followers are not what holds a reel back.
- **Old-style reels are retired (owner, 11 Dec 2026):** laziness, mum's cooking and afro will **not** be posted. Only the hype-men style (polystoriesdaily-style, built on `kit/`) goes out from now on.
- **Benchmark (@polystoriesdaily, same format), 11 Dec:**
  - 114k followers from 20 posts, about one a day. Higgsfield is their creative partner (a link in the bio).
  - Views of their 18 reels: 14.6M, 4.9M, 4.7M, 4.6M, 4.2M, 3.7M, 3.5M, 3M, 2.5M, 2.4M, 1.9M, 1.7M, 1.2M, 1.1M, 873k, 523k, 212k, 37k. The 37k one is the newest, a screen-capture "making of".
  - Their median reel gets about 2.4M views, roughly 1,000× ours. A flop for them is still 200k.
  - Their best premises are **physical escalations that end at cosmic scale** (loudness, punches, kicks, weight → black hole). The **sound itself** is part of the premise.

**Diagnosis (rewritten 14 Dec 2026 from the insights; 7 reels, so strong hints and not proof):**
1. **Nobody sends our reels to a friend any more.** Rizz and yams got 86-92 shares per 1,000 views. Every reel since got 0-5. Likes only fell by half or so and have recovered (domino 49 per 1,000); shares fell about 20 times. Instagram names watch time, likes and sends as its top signals, and sends count slightly more for reaching non-followers.
2. **Suspect A: length.** The two shared reels are the only ones under a minute (58 s). All five reels of 75-111 s got 0-5 shares per 1,000. This fits all 7 reels.
3. **Suspect B: premise.** Rizz and yams are words people tease each other with, so sending the reel says "this is you". Wi-Fi, luck, hype men and dominoes are about nobody the viewer knows. But drip is also that kind of word and got 2 per 1,000 at 96 s, so the premise alone doesn't explain it. The other difference is that rizz and yams were simply our first two posts. The earlier diagnosis (physical spectacle is the fix) has no support so far: hype men and domino slam have the spectacle and still aren't shared.
4. **Sharing alone isn't enough.** Yams was shared as much as rizz and still stopped at 2.1k. Likely reasons, none confirmed: fewer likes and saves, or Instagram holding back a suggestive joke (its recommendation rules exclude suggestive content, and it tightened this for India in Nov 2026). So: teasing premises, but clean ones.
5. **Unknown: how many people leave in the first 3 seconds.** The web insights don't show it and the API needs one more permission (see "The stats loop"). Until then, don't claim a hook worked or failed.
6. **Volume.** One post every 6 days until now; the benchmark posts daily.

The quality is already there. The channel needs premises people send to a friend, shorter reels, and more tries.

---

## Phase 0 — This week
- [x] **Post hype men** (posted 11 Dec with a custom cover). The old-style backlog is dropped; next posts are new kit episodes, **one every other day**.
- [ ] **Post every reel to TikTok and YouTube Shorts too** (same file, no watermark, 9:16). On IG with 62 followers, new reels only reach a small test audience. TikTok and Shorts test new accounts on a wider one.
- [ ] **Caption template:**
  - The premise as the first line ("What if your hype men doubled every day?").
  - "What should he double next? 👇"
  - **At most 5 tags** (Instagram's limit since Dec 2025; `post_reel.py check` enforces it): **#bomboclat** (the niche's own tag), #3danimation, #lowpoly, plus one or two topic tags.
- [ ] **Pin** your best 3 reels on the profile (rizz, hype, then the next winner).
- [x] **Start the tracking sheet:** `stats.csv`, filled automatically (see "The stats loop").

## Swipe posts and stories (owner's yes, 14 Dec 2026)
Reels stay the main thing; these two extras must never delay one. No single photos, memes or daily stories.

**A swipe post, once a week, on a day without a reel.**
- "Your <thing>, Day 1 → Day 30": 6-8 slides at 1080×1350 from a reel that is already out. One day per slide with its size and comparison, the joke on the last slide.
- **How:** `forehead-src/stills.sh` (clean frames) → `forehead-src/swipe.json` → `python3 kit/tools/swipe.py` → `python3 kit/post_reel.py swipe <slug>` → `publish <id>` after the owner's yes.
- Frames come clean from the engine (no captions or counter), like the covers. Same caption rules, at most 5 tags. The owner's yes before each one.
- **It is a test of three.** Start with forehead, after its reel is out. Keep it if any of the three beats the median reel since Wi-Fi on shares per 1,000 views, or if they bring 3 or more follows together. Otherwise drop it.

**A story on reel days.**
- Share the new reel to the story with a poll: "What should double next?" and two ideas from the bank. The owner adds it on the phone (about a minute).
- It is for fans and ideas, not reach: stories mostly go to people who already follow us. The poll winner moves up the idea bank.

## The posting pipeline (every reel)
Claude runs the production steps without stopping: script, voices, `kit/run.sh all`, cover, caption. It then lines the post up in Instagram, and the owner gives one "yes" per post before Share.

1. **Make:** `python3 kit/new_episode.py` → write the episode → `../kit/run.sh voices` → `../kit/run.sh all` (all gates pass) → phone copy to the owner.
2. **Cover:** a clean frame rendered from the engine with no captions, stat card or diary, showing the biggest visual gag. Add the title in Arial Black in the middle 3:4 (the profile grid crop is y 240–1680 of 1920), with the subject in bright green. Save it as `videos/covers/<slug>_cover.jpg`.
3. **Caption:** `videos/covers/<slug>_caption.txt`. It holds the premise line, a two-line Day 1 → final-day contrast, "What should he double next? 👇", and at most 5 tags: #bomboclat #3danimation #lowpoly plus one or two topic tags.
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
5. **Track:** automatic, see "The stats loop".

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
  - **Main episode** (45–58 s, full ladder to cosmic scale): 1–2 a week.
  - **Short** (20–35 s, 3–4 doublings, one gag, reused sets): 2 a week. Shorts test premises cheaply; the winners become main episodes.
- [ ] **Generate voices in batches:** write and generate a week of scripts in one session.

**2. Better premises.** Every new idea must pass all of these:
- **The send test (first, and it can veto the rest):** who would a viewer send this to, and what would they type? "This is you 😭" is a pass. If there's no answer, drop the idea.
- **Clean:** teasing, never suggestive, or Instagram may not recommend it.
- **45-58 seconds.** Fewer days, each one a bigger laugh.
- **Physical and visible.** It escalates into a spectacle that reads with the sound off.
- **Ends at cosmic scale.** The last days break the island, then the planet, then space.
- **A signature sound** that doubles too (the HUSS lesson, §8c), so the audio gag grows with the visuals.
- **Jamaican at the core:** patois lines and local culture, not just an accent on a generic joke.
- **One quotable deadpan line** and a payoff that flips the premise.

**Idea bank** (all new, none repeat our past settings or gags):

**Do these first (they pass the send test, added 14 Dec):**

| Premise | Who you'd send it to | Signature sound | Ladder to cosmic | Payoff |
|---|---|---|---|---|
| Your **forehead** doubled every day (script: `episodes/ep-forehead-script.md`) | the friend with the big forehead | "SHIIING!" | passport photo → solar jerk grill → cinema screen → cricket ground → Everest → once round the Earth | his hairline comes back round and he looks normal, until Day 31 |
| Your **"soon come"** (lateness) doubled every day | the friend who is always late | "Soon come!" | 5 minutes → misses the party → the wedding → the century → the end of the universe | everyone else is even later |
| Your **snoring** doubled every day (script: `episodes/ep-snoring-script.md`) | your brother, dad or partner | the snore itself | camper van → sailing boat → train tunnel → studio → old sea map → volcano → the far side of the Earth | he wakes up and nobody can sleep without it |

**Older ideas (put each through the send test before using it):**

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

## The stats loop (automatic, every day)
The scheduled task `polygram-stats` runs each morning. It only reads and learns; it never posts, comments or changes the account.
1. `python3 kit/reel_stats.py log` adds a row per reel to `stats.csv`. Numbers the API refuses are read from each reel's insights page in the in-app browser and added with `fill`.
2. **Judge a reel at 24 h and again at 7 days**, always against the other reels, in this order: shares per 1,000 views (premise), likes and saves per 1,000 (how much people enjoyed it), skip rate (hook) and average watch time ÷ length (pacing) once we can read them.
3. Write what it means in the learning log below, separating what the numbers show from what is a guess, and change this plan only when the numbers support it.
4. On Sundays, also check whether Instagram has changed how it ranks reels, and review the next three premises.

**Missing until the owner adds it:** skip rate and watch time. The "2x.poly poster" app needs the permission `instagram_manage_insights`, then a new token saved in the Keychain.

**What Instagram says ranks reels (checked 14 Dec 2026):** watch time, likes and sends, the last one slightly more for non-followers. To be recommended at all, a reel must be 3 minutes or less, original, without another app's watermark, and not suggestive or violent. At most 5 hashtags. About half of videos are watched without sound. Benchmark for accounts of 1-5k followers: 65 % skip in the first 3 seconds (Socialinsider's sample), and 30-60 s reels reach the most people.

## Experiments
Change one thing at a time, so a result means something.
| # | Reel | What it tests | Expect if true | Result |
|---|---|---|---|---|
| 1 | domino slam (75 s, flash-forward opening) | hook A | fewer people skip than on bass | waiting for skip rate |
| 2 | bass (77 s, straight in) | hook B | as above | posted 16 Dec; 0.5 shares /1k at 9 h; skip rate still unreadable |
| 3 | **forehead** (60 s, teasing premise) | **length** and premise together | 20+ shares per 1,000 views | posted 21 Dec (missed 18 Dec slot); 43 likes at 51 h, views and shares unread (logged out) |
| 4 | **snoring** (58.3 s, teasing premise; script: `episodes/ep-snoring-script.md`) | does short + teasing work twice? | 20+ shares per 1,000 views | posted 23 Dec, waiting for 24 h |
| 4b | the one after: object premise, written for under 58 s | **length** alone | 20+ shares per 1,000 views | moved back one: it fails the send test that snoring passes |
| 5 | three weekly swipe posts, forehead first | a second format | more shares per 1,000 views than the median reel since Wi-Fi, or 3+ follows in total | forehead posted 22 Dec, waiting for 24 h; 2 more to go |

**Owner, 14 Dec 2026:** bass stays at 77 s; cutting a finished reel would spoil its ending. Length is tested by writing new episodes short, never by trimming finished ones.

## Learning log (newest first)
- **23 Dec 2026, forehead past 24 h (likes and comments only; the in-app browser is logged out, so no views or shares).**
  - Measured: forehead (60 s) had 43 likes and 1 comment at both 38 h and 51 h. That is the lowest like count of any reel: the others sit at 49 (luck) to 1,022 (rizz), though they are older. Domino slam already had 74 at 48 h.
  - Snoring (58 s) had 46 likes at 2.7 h, already above forehead at 51 h. Too early to judge.
  - Not known: whether forehead was shown to fewer people or liked less per view. So experiment 3 (20+ shares per 1,000) is open, and the diagnosis and plan stay as they are.
- **21 Dec 2026, bass and domino.** Instagram was logged out in the in-app browser, so views and shares could not be read today; the figures below are from 16 Dec.
  - Measured: bass (77 s) at 9 h had 1,984 views, 36 likes, 0.5 shares and 2.5 saves per 1,000. Domino slam (75 s) at 57 h had 3,117 views, the most of any reel since rizz, with 24 likes and 3.8 shares per 1,000. Five days later bass still shows 71 likes and domino 74, so both have all but stopped (likes only).
  - Still true for all 8 reels: the two under a minute got 86-92 shares per 1,000, the six from 75 to 111 s got 0-5.
  - Guess: length or premise, still not separated. Forehead (60 s, teasing, posted today) is the first test.
- **14 Dec 2026, first read of the insights.** Shares fell from about 90 per 1,000 views (rizz, yams) to 0-5 (everything since). Both winners run 58 s and tease the viewer's friends; drip (slang too, but 96 s) was not shared, so length is at least as likely a cause as premise. Domino slam at 5 h: 1,418 views and 49 likes per 1,000, the best like rate since yams, but no shares yet. Too early to judge; read it at 24 h.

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
