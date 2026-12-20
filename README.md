# The Hurk Shinobe

![The Hurk Shinobe — Shotsbury, North Carolina logo](logo.svg)

Logo: `logo.svg` (1024×1024, also inlined as hero/profile image in `index.html` for single-file static deploy). Branding spelling: **The Hurk Shinobe** (H-U-R-K), **Shotsbury**, North Carolina. Repository name and Render URL still use the original `the-herk-shinobe` slug.

Legacy artist site for **Shinobe** (S-H-I-N-O-B-E) — independent hip-hop artist from Salisbury, North Carolina, now based in Greensboro per 2026 interview coverage. Founder/owner of Power Grind Entertainment (Joshua Byrd).

> Built to push his brand and music while he's here to enjoy it. Distinct from the PG Skillet legacy build — same respect, different design.

## Verified music
- "Respect" — single, 2026-11-09 (Spotify / DistroKid HyperFollow)
- *Shinobe Tha Great* — album, Apr 2025, 10 songs: "What I Do" (feat. Rocko), "Goat", "Fedi", "Face", "Kane", "Struggle", "Came Up", "Pu$$y", "She Geekin", "Get Money" (iHeart)
- "Bricks" — YouTube video, PowerGrind ENT
- "She Geekin" — 2015 single, from then-forthcoming *Street Diaries Vol. 1* (RESPECT. Magazine; project release unverified)

## Interviews / media
- Industries Most Wanted: https://www.youtube.com/watch?v=sF3SHpQK5Z4
- Trilla TV exclusive interview: https://www.youtube.com/watch?v=jdM3JM_WRBY
- WLJZ 107.1 Livingstone College Radio Artist Spotlight with Mz Good Newz (Nov 2026): https://www.instagram.com/p/DfYgIYqDFs2/
- RESPECT. Magazine (2015): https://respect-mag.com/2015/07/new-music-shinobe-she-geekin/

## Links
- Spotify artist: https://open.spotify.com/artist/2SqE202bCldiU3k9FpcBwt
- Spotify "Respect": https://open.spotify.com/track/4MmRWyuN6Pa7ppVIE6kuuI
- iHeart artist: https://www.iheart.com/artist/shinobe-46600632/
- "Bricks": https://www.youtube.com/watch?v=LROHWZCOVmo
- Respect (DistroKid): http://distrokid.com/hyperfollow/shinobe/respect/
- Shinobe Tha Great (DistroKid): http://distrokid.com/hyperfollow/shinobe/shinobe-tha-great/
- Power Grind site: http://shinobe5.merlin.site/
- Instagram: @shinobe5 / @shinobe_5
- Threads: @shinobe_5

No verified Discogs, Genius, TikTok, Facebook artist page, or Salisbury Post article found as of 2026-12-20. See RESEARCH.md for sources, unverified items, and same-name artists excluded.

## Landing page design + content inventory (2026-12-20 redesign)
Dark horror aesthetic per Dolo: black background, red blood-splatter (CSS radial gradients), dripping blood SVG header/rule, drippy red display type. No graphic gore photos.

### Embedded in index.html (plays on page)
- YouTube "Bricks": https://www.youtube.com/watch?v=LROHWZCOVmo (embed LROHWZCOVmo)
- YouTube Industries Most Wanted interview: https://www.youtube.com/watch?v=sF3SHpQK5Z4
- YouTube Trilla TV exclusive: https://www.youtube.com/watch?v=jdM3JM_WRBY
- Spotify "Respect" track embed: https://open.spotify.com/track/4MmRWyuN6Pa7ppVIE6kuuI
- YouTube thumbnails as photo cards (i.ytimg.com hqdefault for the 3 videos above)

### Linked cards (not embeddable / social / radio)
- WLJZ 107.1 Artist Spotlight full interview: Mz Good Newz YouTube channel https://www.youtube.com/channel/UC_Zv18ObvqSmrCuSbA7icfA ("Who is @Shinobe5 from Salisbury, NC" — video ID not surfaced in search, channel linked)
- WLJZ spotlight photo/post: https://www.instagram.com/p/DfYgIYqDFs2/ ; studio reel https://www.instagram.com/reel/DfdilqkMKvF/ ; Facebook reel https://www.facebook.com/reel/1106407535571983/ ; FB post https://www.facebook.com/permalink.php?story_fbid=pfbid0nWpU3egMBiDg1XN3YozB4epacB59D2nCLqFGT2WGvGx41tvsfh9ssxot3xWxh85zl&id=100000105320139
- Spinz 92.9 airplay proof: https://onlineradiobox.com/us/spins/playlist/4?lang=en
- Hits On Replay reel: https://www.instagram.com/reel/DfU3AibK8U2/ ; Trilla promo: https://www.instagram.com/reel/DfVYwulsbQc/ ; Threads: https://www.threads.com/@shinobe_5/post/DgLubxLEYdX
- RESPECT. "She Geekin": https://respect-mag.com/2015/07/new-music-shinobe-she-geekin/
- Power Grind services: bookings/interviews/mixtape/podcast pages on shinobe5.merlin.site


## App (admin / events / booking / merch / signup)
Tabs: Upcoming Events, Booking, Merch Store, Sign Up, Admin (PIN).
Run: `npm install && ADMIN_PIN=change-me npm start` — tests `npm test`.
Deploy: render.yaml web service (replaces static-only; same repo). Env names in .env.example — values in Render only.
Platforms: docs/platforms.md (PWA, Google Play TWA, Apple PWA/Capacitor, Microsoft PWABuilder).
Merch repo plan: docs/merch-store-repo.md.
