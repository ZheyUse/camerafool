# CameraFool

"The Future of Reflection Technology" - a premium-looking prank app that adds dramatic steps before opening a camera flow.

## Intro

CameraFool is intentionally overdesigned and funny:

1. User visits a beautiful landing page.
2. User clicks **Open Mirror**.
3. User sees a fake permission modal (**Allow** / **Definitely Allow**).
4. User gets dramatic startup text and fake calibration.
5. Then CameraFool launches camera behavior (native-device flow attempt first).

It looks like a $49/month AI product. It mostly opens a camera.

## How It Works

### Main flow

- **Open Mirror** -> opens fake permission modal.
- **Allow** / **Definitely Allow** -> runs dramatic loading sequence.
- After loading:
  - On Windows, it attempts to launch native Camera app via `microsoft.windows.camera:`.
  - On other devices, it triggers native capture intent (`input capture`) where supported.
- If no camera is detected, it shows a **No Camera Detected** modal.

### Demo flow

- **Try Demo Mode** bypasses the fake permission modal and opens the in-page webcam experience for the joke/demo UI.

### Extra prank features included

- Fake AI enhancement
- Fake photo saved toast
- Shutter sound
- Confidence filter text
- Ultra zoom slider
- Fake specs overlay
- Mirror types modal
- Pro mode sliders (brightness actually affects video)

## How To Run Locally

Because camera APIs require secure context in most browsers, use a local server (not direct `file:///`).

```bash
python -m http.server 8000
```

Then open:

- `http://localhost:8000`

## Deploying on Netlify

This project is static and works well on Netlify out of the box.

### Quick deploy

1. Push this folder to a Git repo.
2. In Netlify, create a new site from that repo.
3. Build command: *(leave empty)*
4. Publish directory: `.`

No backend is required for the current app behavior.

## Can This Be Serverless?

Yes.

### Current state

- The current project is already frontend-only static (no server required).
- Netlify static hosting is enough.

### If you want "serverless" features

You can add Netlify Functions for things like:

- Logging prank events (button clicks, selected fake device)
- Feature flags / remote config
- Rate limiting / lightweight API endpoints

Important: **camera access still happens in the browser**, not in serverless functions.

## Notes and Limits

- Browser security limits native app launching behavior by platform/browser.
- Desktop native camera launch may depend on browser support for custom protocol handling.
- On mobile, `capture` behavior can vary by browser; some browsers may show a picker including Camera instead of directly opening camera.

## File Structure

- `index.html` - layout and modals
- `styles.css` - visual design and animations
- `script.js` - prank flow logic and camera behavior

## Taglines

- Your Face, But Web-Based
- Why open your camera... when you can open a website?
- AI-Powered Mirror Experience (not really)
