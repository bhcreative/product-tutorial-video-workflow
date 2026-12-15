# Product Tutorial & Presentation Video Workflow

Make step-by-step tutorial and presentation videos for our own products. Each video opens with a photorealistic intro by our presenter, **Jolin**, then walks a complete beginner through the product with animated explainer scenes and Jolin's narration.

The first product is **ReportCard AI**, a bilingual (English + Chinese) student progress report writer for Singapore tutors.

Based on the original historical documentary workflow by VideoExpress.ai, rewritten for product tutorials.

## Requirements

- A browser-capable agent that can follow the instructions in `SYSTEM_PROMPT.md`.
- Accounts with generation access on:
  - [VideoExpress](https://app.videoexpress.ai/) for the intro, walkthrough scenes and timeline editing
  - [fal.ai](https://fal.ai/) for Jolin's narration voice (MiniMax speech-02-hd with Jolin's saved voice)
  - [TalkingPhotos.ai](https://talkingphotos.ai/) for the optional lip-sync intro
- Sign in when prompted. The agent uses its visible built-in browser unless you allow another browser. It never types your passwords or API keys.

This folder holds instructions for browser automation. It is not a standalone program or an API workflow.

## How to use

1. Load `SYSTEM_PROMPT.md` as the instructions for your browser automation agent, or ask the agent to read and follow it.
2. Start the workflow. It asks six questions together:

   | Question | Default |
   |---|---|
   | Product and topic/script | ReportCard AI, a general "how to use it" tutorial for beginners |
   | Presenter | Jolin, 25, Eurasian Chinese, beige coat, Singapore English voice |
   | Ratio | Landscape 16:9; Vertical 9:16 is also supported |
   | Duration | 60 seconds total, up to 5 minutes |
   | Walkthrough style | Real screen walkthrough; Illustrated and Whiteboard & Ink are also supported |
   | Intro method | Title cards only for Real screen; VideoExpress native speech or TalkingPhotos.ai lip sync for the other styles |

3. Reply with your choices. For example:

   ```text
   Product and topic: ReportCard AI, how to write your first bilingual report.
   Presenter: Keep Jolin.
   Ratio: Landscape.
   Duration: 120 seconds.
   Walkthrough style: Real screen walkthrough.
   Intro method: Title cards only.
   ```

4. Let the agent finish generation and timeline assembly. It saves the project and clicks **Export Video**, then stops. It does not download the video.

## What it creates

**Presenter intro, at least 20 seconds:** a character sheet sets Jolin's look. The agent saves it to My AI Images, uses it as a consistent-character reference for the intro scene, then makes speaking clips with the same voice description. With the TalkingPhotos.ai method, the intro uses Jolin's fal.ai voice, so it matches the narration.

**Product walkthrough:** Jolin's narration from fal.ai covers what the product is, who it is for, each usage step in the real order of the app, the result, and a call to action. Scenes show a tutor using the app on a laptop or phone.

**Three walkthrough styles:**
- **Real screen walkthrough** (default): the live app recorded with sample data and a mocked AI reply, plus title cards, big captions and Jolin's narration. Template in `templates/realscreen/`.
- **Illustrated**: clean flat vector explainer look in navy, gold, white and sky blue.
- **Whiteboard & Ink:** hand-drawn marker explainer look. It reuses the Illustrated version's script, narration and scene list as its base.

**Product facts stay true:** the agent reads the live product page first and uses the exact step names, field names, buttons and prices. It never invents features and never shows real full names, API keys or admin pages. Readable words go in editor captions, not in generated images.

**Active multi-shot clips:** prompts use `Total duration` and timed `SHOT 1 / SHOT 2 / SHOT 3` sections with hard cuts and different camera angles. Each shot shows a clear action (click, type, choose, press) and the result on screen.

## Adding a new product

Add a Product Card for it in `SYSTEM_PROMPT.md` under **PRODUCT CARD**, using the ReportCard AI card as the template: what it is, who it is for, the problem it solves, live link, plans, the steps in order, privacy tips and the call to action.

## Audio and video timing

The requested duration guides the first script. Once the narration is finished, it is reused unchanged: no repeated generation, audio cuts, silence trimming or speed changes to force a target length.

The narration starts after the real intro end point. Video coverage runs to the audio clip's right edge. To remove extra footage, the agent puts the playhead at that edge, selects the last video clip, clicks **Cut**, and deletes only the extra right-hand piece. The final length follows the finished audio plus intro, so it can differ a little from the first estimate.

## Working preferences

- No routine audio or video playback QA and no unrequested Share actions.
- Presenter speech stays audible; walkthrough clip audio is muted under the narration.
- Reuse finished assets when resuming a production.
- Edit instructions in place; no timestamped backup prompts or extra reports.
- Generated visuals and voice can vary. Review the saved result before publishing.

## Files

- [SYSTEM_PROMPT.md](SYSTEM_PROMPT.md): instructions the automation agent follows.
- `README.md`: this short usage guide.
