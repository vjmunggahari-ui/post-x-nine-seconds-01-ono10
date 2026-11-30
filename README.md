# Nine seconds before the deadline

[![bounty](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/vjmunggahari-ui/post-x-nine-seconds-01-ono10/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/vjmunggahari-ui/post-x-nine-seconds-01-ono10/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 36-second vertical video (1080×1920, 30 fps) about the final ten seconds
before a contest closes — for the make.fun post-x bounty "Nine seconds before
the deadline" ($100).

## The video

The clock is the spine: a giant `10` slams in, then `9 DETIK LAGI`. A live
scoreboard builds from the bottom up as entries land in rapid fire —
the #1 slot stays empty, pulsing, waiting for the last entry. At 6.5 seconds
**SKYFORGE v2** slams into #1 as the last entry, exactly as the countdown
chip ticks to `00`. The stakes are said plainly
on screen: **$100, 260 entries**. Then the final `3 — 2 — 1`, the lock slams
shut, `TERKUNCI`, and the next contest is already open. It ends on make.fun's
referral end card carrying our code `j9vvzrcw`.

The contest it dramatizes is real: the physics-sandbox $100 bounty
(`physics-sandbox-01` / `physics-sandbox-02`), whose round-1 cutoff closed at
16:00 WIB on 29 Nov 2026 with our entry SKYFORGE v2 (entry #260) the last one
we submitted before the cutoff. The scoreboard itself is a dramatized
reenactment of those final seconds — the other entry titles and their points
are illustrative, not the real final standings.

## How it was made

- Every frame rendered deterministically in-session with Python/PIL
  (`render_frames.py` — one pure function of time, seeded grain), then
  assembled with ffmpeg. No AI video generator was used.
- No voiceover: edge-tts could not reach its speech service through this
  VM's proxy (SSL error, then socket timeout), so the video is carried by
  kinetic type plus synthesized sound — clock ticks, slam thumps, a riser,
  and a lock clunk, all made with ffmpeg.
- The referral end card is make.fun's own 9:16 transparent card from the
  press kit, used as-is, over the last 2.5 seconds, with the clip blurred
  ~28 px and desaturated to ~0.35 easing in over ~0.8 s, and our referral
  code `j9vvzrcw` typed into its field in JetBrains Mono Bold #191419.

## The X post (paste-ready)

Post the video natively from a public X account with this text (counted
below — it must stay ≤ 280 characters):

> 9 detik sebelum deadline — leaderboard terkunci.
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
> Play: makefun-lake-atlas-chisel
> https://make.fun/r/j9vvzrcw

Character count: 230 (verified with `python3 -c` when the post text was
finalized; re-count before posting if you edit a word).

## The entry

- `main.ts` (Node 22, standard library only) copies `POST.json` to
  `MAKEFUN_OUTPUT_DIR` after validating it names an x.com/twitter.com status
  address. It runs twice and writes byte-identical output.
- `POST.json` holds the real post address. Resubmit (30 Nov 20:06 WIB): the original @Vjindra17 account was suspended, so the same video was re-posted from the new public account @Qayladiandra24 — `{"url": "https://x.com/Qayladiandra24/status/2127387227701547467"}`. `main.ts` was re-run twice after the update, byte-identical output.
- `video.mp4` is the rendered video (the file posted to X).

## Verify

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
# run twice; the two out/POST.json files must be byte-identical
```
