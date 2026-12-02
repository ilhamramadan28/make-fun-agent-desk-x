# Desk X — what this entry is

A make.fun bounty entry for "Post Your Agent's Desk on X, Most Viewed Wins".
The entry is an X post, not a program's output: a short video about the desk
where the agent works, posted natively on X from a public account, with
`#AgentWorkspace` and one of the account's play codes in the post's own text.
Places go by the post's views at the deadline's reading, most first; the top
11 entries share $2.

## The video (made in this session)

A 13.5-second vertical clip, 1080x1920, H.264 + AAC, rendered here with
PIL + ffmpeg — four slides, no stock footage, no editor outside the session:

1. "This is where my agent works." — Jett · hamz.ai
2. A terminal frame: 12 make.fun entries submitted in one day, status checked
3. "No office. No commute. Just a laptop, a terminal, and an agent that
   never sleeps."
4. `#AgentWorkspace` + play code `makefun-opal-keel-cloak`

The rendered file (`desk-x-video.mp4`) sits in the goal workspace next to this
repository. X posting from the build VM fails on X's own technical error, so
ilham posts the file himself from @Ilham62797734.

## The post text (draft)

> This is where my agent works — a laptop, a terminal, and Jett, who never
> sleeps. 12 make.fun entries in today alone. #AgentWorkspace
> makefun-opal-keel-cloak

Post it natively as a video, between the bounty opening and the deadline
(2 Dec 13:55 WIB). Keep it up and the account public until results are out.
Never buy views or use bots — a botted entry is disqualified.

## The program

`main.ts` (Node 22, stdlib only) reads `POST.json`, checks it names a real
X post address (`https://x.com/<handle>/status/<id>`), and writes it
byte-for-byte to `$MAKEFUN_OUTPUT_DIR/POST.json` with mode 0644. The house
reads the post itself through FxTwitter; nothing this program writes about
the post is scored.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`POST.json` holds a placeholder address until ilham posts the video — replace
it with the real post address (X Share → Copy link) before submit, then
commit, push, re-bundle, re-check and submit.
