# Real screen walkthrough template (ReportCard AI example)

This folder records the live app with sample data and builds the finished tutorial video.

## Files

- `record.js`: Playwright recorder. Serves the saved app page, mocks the AI reply with a sample report, types sample data with a fake API key, moves a soft cursor, and saves screencast frames for each step into `s3` to `s7`.
- `cards.js`: renders the hook, promise, privacy, pricing and WhatsApp cards (`s1`, `s2`, `s8`, `s9`, `s10`) and the caption bands (`c*.png`) at 1920x1080.
- `build.py`: fits each recorded step to its narration part, adds the captions, joins all scenes, lays `narration.mp3` under them, and exports `build/final.mp4`.

## How to run

1. Save the live page next to the scripts as `app.html`, for example with `curl -A "Mozilla/5.0" -o app.html <live page URL>`. Do not commit it.
2. Generate Jolin's narration on fal.ai with 1-second pause markers between parts and save it as `narration.mp3`.
3. Run `ffmpeg -i narration.mp3 -af silencedetect=n=-35dB:d=0.6 -f null -` and put the pause midpoints into the `B` list at the top of `build.py`.
4. Run `node record.js`, then `node cards.js`, then `python3 build.py`.
5. Check a still from every scene and listen to the result before sending it.

## Rules

- Sample data only: a made-up first name, no surname, NRIC or health details.
- The API key typed on screen is fake and shows as dots. The AI reply is mocked, so no real key is used.
- Show the official WhatsApp contact only, never an email address.
- Change the page URL, field steps, sample report, card text and captions for another product.
