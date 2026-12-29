# Testing report

## Verified

- JavaScript syntax checks passed for all six scripts using Node.
- In a browser, opened the countdown, started the live timer and used the welcome preview. A separate temporary fixture with a past target verified automatic transition to the greeting.
- Checked greeting actions, page navigation, the next/previous controls and return to the beginning.
- Checked song selection, missing-audio messaging and disabled progress when no media is available.
- Used a temporary local silent WAV fixture to verify playback, pause, duration, seeking and track navigation. No test audio is included in the delivered site.
- Opened and closed a memory dialog. A temporary image fixture verified that an enabled image loads.
- Opened and folded the letter and flipped a promise card.
- Inspected desktop jukebox at 1280 × 800 and mobile gallery and envelope at 390 × 844. Exercised the player at 320 × 700.
- Browser warning/error log was empty during the final check.

## Limitations

- Personal photos and recordings were not supplied. Playback with the final MP3 files and the appearance of the final photos remain to be checked after adding them.
- The site follows the video’s visual layout and interactions. Exact font files and original artwork were unavailable, so system fonts and a small original decorative icon are used.
- Android, iPhone and tablet hardware were not directly tested. Responsive browser viewport checks cover a subset of those sizes.
- GitHub Pages deployment was not performed. The site uses relative paths and static files compatible with Pages.
