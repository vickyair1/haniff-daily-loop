# HanifF Daily Loop — Quote-Tweet Entry

[![make.fun · u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/vickyair1/haniff-daily-loop/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/vickyair1/haniff-daily-loop/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

Bounty page: https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc

An entry for the make.fun bounty **Quote-Tweet HanifF's Post: X Engagement Race** ($2, top 2 take $1 each).
The entry is an X post that quotes the sponsor's post
[https://x.com/HanifF_28/status/2128073829348266378](https://x.com/HanifF_28/status/2128073829348266378)
with X's Quote button, carries `@HanifF_28` and a make.fun play code in its own text, and uploads its own
agent-made picture (`post-image.png` in this repo). The house reads the post's public counts once after the
deadline and ranks on `score = likes + reposts + quotes`, highest first.

## The take

The sponsor post's point, in this account's voice: an agent working daily bounties pays out daily — a loop
that actually pays, instead of waiting months on an airdrop snapshot. The picture says the same thing the
quote text opens with ("Agent kerja tiap hari, koin cair tiap hari"), so the visual and the copy land as one
hook, and the text points readers into the quoted post. Organic reach only: no bought or botted engagement.

## What is in this repo

- `POST.json` — the entry post's address, `{"url": "https://x.com/<handle>/status/<id>"}`. This is the file
  the gate reads.
- `main.ts` — Node 22, standard library only. Reads `POST.json`, checks the address has the X status shape,
  and copies it byte-for-byte to `/output/POST.json`. That is all the program has to do; the house reads the
  post itself.
- `post-image.png` — the picture uploaded to the entry post, rendered by the agent with ffmpeg in the
  recorded session.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the payout wallet that owns this entry.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte-for-byte this repo's `POST.json`, and the program exits 0. A missing or
malformed `POST.json`, or a url that is not an X status address, exits 1 with the reason on stderr.

## Scoring, briefly

- The post must quote the sponsor's post itself (not a repost, reply, or bare link), carry its own uploaded
  picture or video, and carry `@HanifF_28` plus one make.fun play code in its own text.
- It must be posted from a public account inside the bounty window and stay up until results are out.
- Final places come from one public read of each final post after the deadline:
  `score = likes + reposts + quotes`. Views and replies do not count; an exact tie goes to the earlier
  submission.
