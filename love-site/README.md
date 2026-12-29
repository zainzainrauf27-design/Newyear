# Happy New Year, My Love

A responsive, single-page romantic greeting built with HTML, CSS and vanilla JavaScript. The six screens follow the reference video’s countdown, greeting, jukebox, memories, letter and promises sequence.

## Run locally

Open `index.html` in a browser. For the same behavior as a hosted site, run this command from the project folder if Python is installed.

```sh
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Personalize

Edit `js/config.js` to change the name, greeting, year label, countdown target, song titles and notes, photo captions, letter, promises and final wish.

- An empty `countdownTarget` counts to the next January 1 in the visitor’s local time zone. For a specific instant, use an ISO timestamp with an offset, such as `2027-01-01T00:00:00+00:00`.
- The reference’s 2026 wording is the initial sample. Update `year`, `coupleCaption` and `promiseIntro` together for another year.
- Start Midnight Countdown displays the live time remaining. At zero it opens the greeting. Preview welcome opens it immediately for demonstrations.

### Photos

1. Place your own images in `assets/images/`, using `photo-01.jpg` through `photo-06.jpg` or other names.
2. Match each `file` path in the `photos` array.
3. Set `available: true` for each photo you added.

Photos are cropped to fit the cards. Selecting a card opens its caption and note. Missing or unreadable photos retain the placeholder.

### Music

1. Place your own audio files in `assets/music/`, using `song-01.mp3` through `song-03.mp3` or other names.
2. Match each `file` path in the `songs` array and set `available: true`.
3. Edit the title, artist, tag, note and reason as desired.

Playback begins only after a user action. The player supports play/pause, previous/next, selecting a track, seeking and elapsed/total time. Missing or unreadable audio displays a message. Media is intentionally absent from this delivery.

## GitHub Pages

1. Create a GitHub repository and add the contents of this folder at its root.
2. Commit and push the files to your chosen branch.
3. In the repository’s Settings → Pages, choose **Deploy from a branch**, then select the branch and `/ (root)`.
4. Open the Pages URL shown after deployment. Relative asset paths also work under a repository subdirectory.

No build step or server-side service is required. GitHub Pages makes the site and uploaded media publicly accessible. Choose a suitable hosting arrangement for private photos and recordings.

## Files

- `index.html` contains the page structure.
- `css/` contains styles, responsive rules and animations.
- `js/config.js` contains editable content.
- `js/` also contains countdown, player, gallery, interaction and navigation scripts.
- `assets/images/` and `assets/music/` are ready for personal media.
- `assets/couple.svg` is the decorative couple icon.

See `TESTING.md` for checks and limitations.
