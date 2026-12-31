# Letras - Spanish through salsa songs (v1)

Tap a word, see its meaning on its own and in the sentence, save it. Everyone can use it,
only signed-in users can save.

- [x] Song data as files in `data/songs/` (no admin page in v1)
- [x] Rebelión: official YouTube embed, our own Spanish story text, lyrics pasted by the school
- [x] `SavedWord` model + migration
- [x] Save / delete server actions (word data resolved server-side from the song file)
- [x] `/letras` list + saved words, `/letras/[slug]` reader
- [x] Nav link and `Letras` messages (el/en/es)
- [x] `pnpm tsc --noEmit`, `pnpm lint`, every story word has a translation

Added after v1: tap a line to seek the video, with an admin-only sync mode (`SongTiming`).

Out of scope: games, spaced repetition, admin UI for songs.

Lyrics are copyrighted: only add text the school has the right to publish.

## Review

- Line times ship in `data/songs/rebelion-timing.ts`, read off the official lyric video. An admin
  sync (desktop only) replaces them, until the video or the number of lines changes
- Follows playback and dragging; current line on top, the others grey
- Desktop: video left, scrolling panel right. Phone: full screen player
- The song page is exactly one screen: no footer (`data-player` in globals.css), only the list
  scrolls, the video shrinks on short windows
- Story tab is plain Greek text. No settings tab
- Second song "Un sueño y nada más": no lyric video, so line times come from the video's automatic
  captions (one per two rows) and lines in between are estimated
- Tried in Chrome at desktop and phone size, not on a real phone and not by ear
- Third song "La vida es un carnaval": the school's video is a still cover, so line times come from
  the official lyric video of the same recording, shifted by the 0.46s between the two
